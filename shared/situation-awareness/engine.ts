/**
 * Situation Awareness Engine orchestrator.
 * Interprets deterministic decision outputs — zero engineering calculations.
 */

import { determineAwarenessLevel } from "./awareness";
import {
  buildAttentionAreas,
  buildRecommendedAttention,
  buildRecommendedMonitoring,
  classifySystems,
  collectKeySignals,
} from "./attention";
import { SITUATION_AWARENESS_MODULE_METADATA } from "./metadata";
import { normalizeSituationInput } from "./mapping";
import { determineRiskLevel } from "./risk";
import { determineOverallSituation } from "./status";
import { determineStability } from "./stability";
import {
  buildShiftFocus,
  buildTodayFocus,
  determineUrgency,
} from "./urgency";
import type {
  SituationAiMetadata,
  SituationAwarenessInput,
  SituationAwarenessResult,
  SituationBusinessImpact,
  SituationDigitalTwinMetadata,
  SituationHistorianMetadata,
  SituationPlannerMetadata,
} from "./types";

export function runSituationAwareness(
  input: SituationAwarenessInput
): SituationAwarenessResult {
  const generatedAt =
    input.executiveDecisionCard.generatedAt ?? new Date().toISOString();
  const context = normalizeSituationInput(input);
  const signals = input.signals ?? input.boilerHealth.signals;

  const hasOpportunity =
    input.engineeringOpportunity.topOpportunity !== null &&
    input.engineeringOpportunity.opportunityQueue.length > 0;

  const { situation: overallSituation, ruleId: situationRuleId } =
    determineOverallSituation(context, hasOpportunity);

  const riskLevel = determineRiskLevel(
    context,
    input.executiveDecisionCard,
    input.operationalPriority,
    input.boilerHealth
  );

  const { urgency, ruleId: urgencyRuleId } = determineUrgency(
    context,
    input.operationalPriority
  );

  const { level: awarenessLevel, ruleId: awarenessRuleId } =
    determineAwarenessLevel(overallSituation, riskLevel, urgency);

  const { stability, ruleId: stabilityRuleId } = determineStability(context);

  const systems = classifySystems(
    input.boilerHealth,
    context.trendDirection
  );

  const attentionArea = buildAttentionAreas(
    context,
    input.boilerHealth,
    signals,
    input.crossDisciplineCorrelation
  );

  const todayFocus = buildTodayFocus(
    input.executiveDecisionCard,
    input.operationalPriority
  );
  const shiftFocus = buildShiftFocus(
    input.operationalPriority,
    overallSituation
  );

  const recommendedAttention = buildRecommendedAttention(
    attentionArea,
    overallSituation
  );
  const recommendedMonitoring = buildRecommendedMonitoring(
    input.boilerHealth,
    signals,
    overallSituation
  );
  const keySignals = collectKeySignals(
    input.executiveDecisionCard,
    signals
  );

  const businessImpact: SituationBusinessImpact = {
    summary: input.executiveDecisionCard.businessImpact.summary,
    primaryCategory:
      input.executiveDecisionCard.businessImpact.primaryCategory,
    currency: input.executiveDecisionCard.businessImpact.currency,
  };

  const aiMetadata: SituationAiMetadata = {
    assumptions: [
      "Situation Awareness interprets deterministic outputs only.",
      "No engineering calculations, scoring, or recommendation generation.",
      "Situation, awareness, stability, and urgency driven by registry.ts.",
      "Executive Decision Card is the primary executive narrative source.",
    ],
    interpretationTrace: [
      `Executive: ${context.executiveStatus} | Operational: ${context.operationalStatus}`,
      `Health: ${context.healthScore}/100 (${context.healthStatus})`,
      `Trend: ${context.trendDirection} | Forecast: ${context.forecastStatus}`,
      `Signals: ${context.signalCount} (${context.criticalSignalCount} critical)`,
      `Situation rule: ${situationRuleId} → ${overallSituation}`,
      `Stability rule: ${stabilityRuleId} → ${stability}`,
      `Urgency rule: ${urgencyRuleId} → ${urgency}`,
      `Awareness rule: ${awarenessRuleId} → ${awarenessLevel}`,
    ],
    situationRuleId,
    awarenessRuleId,
    sourceModules: [
      "executive-decision-card",
      "operational-priority",
      "engineering-opportunity",
      "boiler-health",
      input.timeline ? "timeline" : null,
      input.forecast || input.timeline?.forecast ? "forecast" : null,
      input.crossDisciplineCorrelation ? "cross-discipline-correlation" : null,
    ].filter((m): m is string => m !== null),
  };

  const historianMetadata: SituationHistorianMetadata = {
    timestamp: generatedAt,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    overallSituation,
    awarenessLevel,
    riskLevel,
  };

  const plannerMetadata: SituationPlannerMetadata = {
    plannerReady:
      input.operationalPriority.plannerMetadata.plannerReady ||
      input.engineeringOpportunity.plannerMetadata.plannerReady,
    shiftActionRequired:
      urgency === "immediate" || urgency === "high",
    todayFocusCount: todayFocus ? 1 : 0,
    monitoringCount: recommendedMonitoring.length,
  };

  const digitalTwinMetadata: SituationDigitalTwinMetadata = {
    assetContext: context.boilerName,
    criticalSystemCount: systems.criticalSystems.length,
    positiveSystemCount: systems.positiveSystems.length,
    signalCount: context.signalCount,
  };

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    overallSituation,
    awarenessLevel,
    stability,
    riskLevel,
    urgency,
    attentionArea,
    criticalSystems: systems.criticalSystems,
    positiveSystems: systems.positiveSystems,
    degradingSystems: systems.degradingSystems,
    recoveringSystems: systems.recoveringSystems,
    todayFocus,
    shiftFocus,
    executiveHeadline: context.executiveHeadline,
    executiveSummary: context.executiveSummary,
    confidence: context.confidence,
    businessImpact,
    recommendedAttention,
    recommendedMonitoring,
    keySignals,
    generatedAt,
    historianMetadata,
    plannerMetadata,
    digitalTwinMetadata,
    aiMetadata,
  };
}

export { SITUATION_AWARENESS_MODULE_METADATA };
