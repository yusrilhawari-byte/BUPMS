/**
 * Explainability mapping and input normalization.
 */

import type {
  EngineeringExplanation,
  EngineeringExplanationInput,
  NormalizedExplainabilityContext,
} from "./types";

function parseRootCause(overallRootCause: string): {
  primaryProblem: string;
  primaryCause: string;
} {
  const parts = overallRootCause.split("→").map((s) => s.trim());
  if (parts.length >= 2) {
    return { primaryProblem: parts[0], primaryCause: parts[1] };
  }
  return {
    primaryProblem: overallRootCause,
    primaryCause: overallRootCause,
  };
}

export function normalizeExplainabilityInput(
  input: EngineeringExplanationInput
): NormalizedExplainabilityContext {
  const { rootCauseReasoning: rcr, crossDisciplineCorrelation: cdc, boilerHealth: bh } =
    input;

  const { primaryProblem, primaryCause } = parseRootCause(rcr.overallRootCause);

  const signalCodes = [
    ...new Set([
      ...rcr.context.signalCodes,
      ...(input.signals ?? []).map((s) => s.signalCode),
      ...cdc.publishedSignals.map((s) => s.signalCode),
      ...bh.signals.map((s) => s.signalCode),
    ]),
  ];

  return {
    equipmentId: rcr.equipmentId,
    boilerName: rcr.boilerName,
    timestamp: rcr.timestamp,
    selectedRootCause: rcr.overallRootCause,
    primaryProblem,
    primaryCause,
    healthScore: bh.overallHealthScore,
    healthStatus: bh.healthStatus,
    healthNarrative: bh.executiveSummary.narrative,
    correlationRuleCount: cdc.findings.length,
    reasoningChainCount: rcr.reasoningChains.length,
    signalCodes,
    disciplineScores: bh.disciplineScores.map((d) => ({
      disciplineId: d.disciplineId,
      score: d.score,
      status: d.status,
      confidence: d.confidence,
    })),
    hasHistoricalTrend: !!rcr.context.historicalTrend,
    hasForecast: !!rcr.context.forecastDirection,
    businessImpactSummary: rcr.businessImpact.summary,
  };
}

export function mapToMissionControl(
  explanation: EngineeringExplanation
) {
  return {
    title: explanation.title,
    summary: explanation.summary,
    selectedRootCause: explanation.selectedRootCause,
    confidence: explanation.confidenceLevel,
    recommendedAction: explanation.recommendedAction,
    alternativeCount: explanation.alternativeCauses.filter((a) => !a.isPrimary)
      .length,
  };
}

export function mapToEvidenceDrawer(
  explanation: EngineeringExplanation
) {
  return {
    supportingEvidence: explanation.supportingEvidence,
    contradictingEvidence: explanation.contradictingEvidence,
    ruleTrace: explanation.ruleTrace,
    assumptions: explanation.assumptions,
  };
}

export function mapToReports(
  explanation: EngineeringExplanation
) {
  return {
    title: explanation.title,
    summary: explanation.summary,
    narrative: explanation.engineeringNarrative,
    confidenceBreakdown: explanation.confidenceBreakdown,
    alternativeCauses: explanation.alternativeCauses,
    businessImpactSummary: explanation.businessImpactSummary,
  };
}

export function mapToHistorian(
  explanation: EngineeringExplanation
) {
  return explanation.historianMetadata;
}

export function mapToDigitalTwin(
  explanation: EngineeringExplanation
) {
  return explanation.digitalTwinMetadata;
}

export function mapToPlanner(
  explanation: EngineeringExplanation
) {
  return {
    ...explanation.plannerMetadata,
    verificationPlan: explanation.verificationPlan,
    recommendedAction: explanation.recommendedAction,
  };
}

export function mapToCmms(
  explanation: EngineeringExplanation
) {
  return {
    rootCause: explanation.selectedRootCause,
    verificationPlan: explanation.verificationPlan,
    recommendedAction: explanation.recommendedAction,
    confidence: explanation.confidenceLevel,
  };
}

export function mapToAiGrounding(
  explanation: EngineeringExplanation
) {
  return explanation.aiMetadata;
}
