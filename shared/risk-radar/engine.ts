/**
 * Risk Radar Engine orchestrator.
 * Predictive operational risk — interprets deterministic outputs only.
 */

import {
  buildRiskBusinessImpact,
  collectBusinessImpactsFromInput,
} from "./impact";
import { RISK_RADAR_MODULE_METADATA } from "./metadata";
import { normalizeRiskInput } from "./mapping";
import { maxProbability, rankEmergingRisks } from "./probability";
import { resolveRecommendedOwner } from "./owner";
import {
  buildExecutiveNarrative,
  buildMonitoringItems,
  collectFromCorrelation,
  collectFromExecutive,
  collectFromHealth,
  collectFromPriority,
  collectFromRootCause,
  collectFromSignals,
  collectFromSituation,
  collectFromTimelineForecast,
  mergeDuplicateRisks,
} from "./risk";
import { maxSeverity } from "./severity";
import { resolveOverallRiskLevel } from "./registry";
import { buildRiskTimeline, determineTimeWindow } from "./time-window";
import type {
  RiskAiMetadata,
  RiskDigitalTwinMetadata,
  RiskHistorianMetadata,
  RiskPlannerMetadata,
  RiskRadarInput,
  RiskRadarResult,
} from "./types";

export function runRiskRadar(input: RiskRadarInput): RiskRadarResult {
  const generatedAt =
    input.executiveDecisionCard.generatedAt ?? new Date().toISOString();
  const context = normalizeRiskInput(input);
  const signals = input.signals ?? input.boilerHealth.signals;

  const rawRisks = [
    ...collectFromExecutive(input.executiveDecisionCard, context),
    ...collectFromPriority(input.operationalPriority, context),
    ...collectFromSituation(input.situationAwareness, context),
    ...collectFromHealth(input.boilerHealth, context),
    ...collectFromRootCause(input.rootCauseReasoning, context),
    ...collectFromCorrelation(input.crossDisciplineCorrelation, context),
    ...collectFromSignals(signals, context),
    ...collectFromTimelineForecast(context),
  ];

  const emergingRisks = rankEmergingRisks(mergeDuplicateRisks(rawRisks));
  const highestRisk = emergingRisks[0] ?? null;
  const topFiveRisks = emergingRisks.slice(0, 5);

  const maxSev = maxSeverity(emergingRisks.map((r) => r.severity));
  const maxProb = maxProbability(emergingRisks.map((r) => r.probability));

  const { level: riskLevel, ruleId: levelRuleId } = resolveOverallRiskLevel(
    maxSev,
    maxProb,
    context.situation
  );

  const { window: estimatedWindow } = determineTimeWindow(
    input.operationalPriority,
    context.operationalStatus
  );

  const recommendedOwner = resolveRecommendedOwner(
    highestRisk,
    input.operationalPriority
  );
  const recommendedAction =
    highestRisk?.recommendedAction ??
    input.executiveDecisionCard.recommendedTodayAction ??
    null;

  const businessImpacts = collectBusinessImpactsFromInput(input);
  const businessImpact = buildRiskBusinessImpact(highestRisk, businessImpacts);

  const monitoringItems = buildMonitoringItems(emergingRisks);
  const riskTimeline = buildRiskTimeline(emergingRisks);

  const supportingSignals = [
    ...new Set(emergingRisks.flatMap((r) => r.supportingSignals)),
  ].slice(0, 10);

  const supportingDisciplines = [
    ...new Set(emergingRisks.flatMap((r) => r.supportingDisciplines)),
  ];

  const executiveNarrative = buildExecutiveNarrative(
    riskLevel,
    highestRisk,
    context,
    estimatedWindow
  );

  const overallRisk = `${context.boilerName} — ${riskLevel} risk (${maxProb} probability, ${maxSev} severity). ${emergingRisks.length} emerging risk(s) detected.`;

  const aiMetadata: RiskAiMetadata = {
    assumptions: [
      "Risk Radar interprets deterministic outputs only — no engineering formulas.",
      "Severity, probability, time windows, and owners driven by registry.ts.",
      "Business impact consumed from shared/business outputs — no duplicate estimation.",
      "Emerging risk ranking uses registry weights only.",
    ],
    interpretationTrace: [
      `Situation: ${context.situation} | Awareness: ${context.awarenessLevel}`,
      `Trend: ${context.trendDirection} | Forecast: ${context.forecastStatus}`,
      `Emerging risks collected: ${rawRisks.length} → merged: ${emergingRisks.length}`,
      `Max severity: ${maxSev} | Max probability: ${maxProb}`,
      `Overall risk rule: ${levelRuleId} → ${riskLevel}`,
    ],
    registryTrace: emergingRisks
      .slice(0, 5)
      .map((r) => `${r.title}: rule=${r.registryRuleId ?? "none"} score=${r.emergingScore}`),
    sourceModules: [
      "executive-decision-card",
      "situation-awareness",
      "operational-priority",
      "boiler-health",
      input.timeline ? "timeline" : null,
      input.forecast || input.timeline?.forecast ? "forecast" : null,
      input.rootCauseReasoning ? "root-cause-reasoning" : null,
      input.crossDisciplineCorrelation ? "cross-discipline-correlation" : null,
    ].filter((m): m is string => m !== null),
  };

  const historianMetadata: RiskHistorianMetadata = {
    timestamp: generatedAt,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    riskLevel,
    emergingRiskCount: emergingRisks.length,
  };

  const plannerMetadata: RiskPlannerMetadata = {
    plannerReady: input.operationalPriority.plannerMetadata.plannerReady,
    immediateRiskCount: emergingRisks.filter(
      (r) => r.estimatedWindow === "Immediate" || r.estimatedWindow === "Today"
    ).length,
    inspectionCandidates: topFiveRisks.map((r) => r.title),
    estimatedWindow,
  };

  const digitalTwinMetadata: RiskDigitalTwinMetadata = {
    assetContext: context.boilerName,
    affectedDisciplines: supportingDisciplines,
    signalCount: context.signalCount,
    forecastStatus: context.forecastStatus,
  };

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    overallRisk,
    riskLevel,
    emergingRisks,
    highestRisk,
    topFiveRisks,
    probability: maxProb,
    severity: maxSev,
    businessImpact,
    estimatedWindow,
    recommendedOwner,
    recommendedAction,
    monitoringItems,
    supportingSignals,
    supportingForecast: context.forecastInterpretation,
    supportingTimeline: context.trendLabel,
    supportingDisciplines,
    executiveNarrative,
    confidence: context.confidence,
    riskTimeline,
    generatedAt,
    historianMetadata,
    plannerMetadata,
    digitalTwinMetadata,
    aiMetadata,
  };
}

export { RISK_RADAR_MODULE_METADATA };
