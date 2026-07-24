/**
 * Executive Decision Card orchestrator.
 * Aggregates all decision layers — no engineering calculations.
 */

import {
  buildOperationalReadiness,
  deriveExecutiveStatus,
} from "./executive-status";
import { buildExecutiveHeadline } from "./headline";
import { collectHighlights } from "./highlights";
import { EXECUTIVE_DECISION_CARD_MODULE_METADATA } from "./metadata";
import {
  normalizeExecutiveInput,
} from "./mapping";
import {
  consumeActionWindow,
  consumeRecommendedOwner,
  consumeRecommendedTodayAction,
} from "./owner";
import { buildExecutiveSummaryNarrative } from "./summary";
import { CONFIDENCE_WEIGHTS } from "./registry";
import type {
  ExecutiveAiMetadata,
  ExecutiveBusinessImpact,
  ExecutiveDecisionCard,
  ExecutiveDecisionCardInput,
  ExecutiveDigitalTwinMetadata,
  ExecutiveHistorianMetadata,
  ExecutivePlannerMetadata,
} from "./types";

function buildBusinessImpactSummary(
  input: ExecutiveDecisionCardInput,
  topBusinessImpact: string | null
): ExecutiveBusinessImpact {
  const bh = input.boilerHealth.businessImpactSummary;
  const priority = input.operationalPriority.businessPriority;
  const opportunity = input.engineeringOpportunity.estimatedBusinessValue;

  return {
    summary: topBusinessImpact ?? bh.summary,
    primaryCategory: priority.primaryCategory ?? opportunity.categories[0] ?? null,
    annualProjection:
      opportunity.totalAnnualProjection ?? bh.annualProjection ?? null,
    monthlyProjection:
      opportunity.totalMonthlyProjection ?? bh.monthlyCostEstimate ?? null,
    currency: opportunity.currency ?? bh.currency ?? "USD",
  };
}

function deriveOverallConfidence(
  input: ExecutiveDecisionCardInput
): number {
  const w = CONFIDENCE_WEIGHTS;
  const timelineConfidence =
    input.timeline?.confidenceScore ?? input.boilerHealth.confidenceScore;

  return Math.round(
    input.boilerHealth.confidenceScore * w.health +
      input.operationalPriority.confidence * w.operational +
      input.engineeringOpportunity.confidence * w.opportunity +
      (input.rootCauseReasoning?.confidence ?? input.boilerHealth.confidenceScore) *
        w.rootCause +
      timelineConfidence * w.timeline
  );
}

export function runExecutiveDecisionCard(
  input: ExecutiveDecisionCardInput
): ExecutiveDecisionCard {
  const generatedAt =
    input.boilerHealth.timestamp ?? new Date().toISOString();
  const context = normalizeExecutiveInput(input);

  const { status: overallStatus, ruleId: statusRuleId } =
    deriveExecutiveStatus(context);

  const collected = collectHighlights(
    input.boilerHealth,
    input.operationalPriority,
    input.engineeringOpportunity,
    input.rootCauseReasoning,
    input.businessImpacts
  );

  const recommendedOwner = consumeRecommendedOwner(
    input.operationalPriority,
    input.engineeringOpportunity
  );
  const actionWindow = consumeActionWindow(
    input.operationalPriority,
    input.engineeringOpportunity
  );
  const recommendedTodayAction =
    consumeRecommendedTodayAction(
      input.operationalPriority,
      input.engineeringOpportunity
    ) ?? collected.recommendedTodayAction;

  const hasOpportunity = collected.topOpportunity !== null;
  const hasPriority =
    collected.topPriority !== null &&
    (overallStatus === "CRITICAL" ||
      overallStatus === "HIGH RISK" ||
      overallStatus === "WARNING");
  const hasTrendIssue =
    context.trendDirection === "declining" ||
    context.trendDirection === "rapid-decline";

  const { headline, templateId } = buildExecutiveHeadline({
    executiveStatus: overallStatus,
    context,
    highlights: collected.highlights,
    hasOpportunity,
    hasPriority,
    hasTrendIssue,
  });

  const executiveSummary = buildExecutiveSummaryNarrative(
    overallStatus,
    context,
    {
      ...collected.highlights,
      topOwner: recommendedOwner,
      topAction: recommendedTodayAction,
    },
    actionWindow
  );

  const overallConfidence = deriveOverallConfidence(input);
  const operationalReadiness = buildOperationalReadiness(context, overallStatus);
  const businessImpact = buildBusinessImpactSummary(
    input,
    collected.topBusinessImpact
  );

  const aiMetadata: ExecutiveAiMetadata = {
    assumptions: [
      "Executive Decision Card aggregates deterministic outputs only.",
      "No engineering calculations, scoring, or recommendation generation.",
      "Owner and action window consumed from Operational Priority and Opportunity layers.",
      "Status and headline driven by registry.ts exclusively.",
    ],
    aggregationTrace: [
      `BoilerHealth: score=${context.healthScore} status=${context.healthStatus}`,
      `OperationalPriority: status=${context.operationalStatus} top=${collected.topPriority ?? "none"}`,
      `EngineeringOpportunity: status=${context.opportunityStatus} top=${collected.topOpportunity ?? "none"}`,
      `RootCause: ${context.rootCause}`,
      `Timeline: ${context.trendDirection} | Forecast: ${context.forecastStatus}`,
    ],
    statusTrace: [`Status rule: ${statusRuleId} → ${overallStatus}`],
    headlineTemplateId: templateId,
    sourceModules: [
      "boiler-health",
      "operational-priority",
      "engineering-opportunity",
      input.rootCauseReasoning ? "root-cause-reasoning" : null,
      input.crossDisciplineCorrelation ? "cross-discipline-correlation" : null,
      input.timeline ? "timeline" : null,
    ].filter((m): m is string => m !== null),
  };

  const historianMetadata: ExecutiveHistorianMetadata = {
    timestamp: generatedAt,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    executiveStatus: overallStatus,
    healthScore: context.healthScore,
    operationalStatus: context.operationalStatus,
  };

  const digitalTwinMetadata: ExecutiveDigitalTwinMetadata = {
    assetContext: context.boilerName,
    affectedDisciplines: [
      ...new Set([
        ...(input.operationalPriority.digitalTwinMetadata.affectedDisciplines ?? []),
        ...(input.engineeringOpportunity.digitalTwinMetadata.optimizationDisciplines ?? []),
      ]),
    ],
    signalCount: context.signalCount,
    optimizationDisciplines:
      input.engineeringOpportunity.digitalTwinMetadata.optimizationDisciplines,
  };

  const plannerMetadata: ExecutivePlannerMetadata = {
    plannerReady:
      input.operationalPriority.plannerMetadata.plannerReady ||
      input.engineeringOpportunity.plannerMetadata.plannerReady,
    todayActionCount: input.operationalPriority.todayActions.length,
    immediateActionRequired: operationalReadiness.requiresImmediateAction,
    recommendedWindow: actionWindow ?? "This Week",
    shutdownCandidates:
      input.engineeringOpportunity.plannerMetadata.shutdownCandidates,
  };

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    overallStatus,
    headline,
    executiveSummary,
    topPriority: collected.topPriority,
    topOpportunity: collected.topOpportunity,
    topRisk: collected.topRisk,
    topRootCause: collected.topRootCause,
    topBusinessImpact: collected.topBusinessImpact,
    recommendedTodayAction,
    recommendedOwner,
    actionWindow,
    overallConfidence,
    overallHealth: context.healthScore,
    overallTrend: context.trendLabel,
    overallForecast: context.forecastInterpretation,
    businessImpact,
    operationalReadiness,
    keySignals: collected.keySignals,
    topRecommendations: collected.topRecommendations,
    topOpportunities: collected.topOpportunities,
    topEvidence: collected.topEvidence,
    highlights: {
      ...collected.highlights,
      topOwner: recommendedOwner,
      topAction: recommendedTodayAction,
      confidence: overallConfidence,
    },
    generatedAt,
    historianMetadata,
    digitalTwinMetadata,
    plannerMetadata,
    aiMetadata,
  };
}

export { EXECUTIVE_DECISION_CARD_MODULE_METADATA };
