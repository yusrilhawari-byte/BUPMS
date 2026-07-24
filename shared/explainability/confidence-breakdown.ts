/**
 * Confidence breakdown builder for explainability.
 */

import type {
  EngineeringExplanationInput,
  ExplainabilityConfidenceBreakdown,
  ExplainabilityConfidenceFactor,
  ExplainabilityConfidenceLevel,
  NormalizedExplainabilityContext,
} from "./types";

const FACTOR_WEIGHTS = {
  evidence: 0.22,
  ruleConsistency: 0.2,
  correlation: 0.18,
  disciplineAgreement: 0.18,
  historicalAvailability: 0.12,
  missingInformation: 0.1,
} as const;

export function deriveExplainabilityConfidenceLevel(
  score: number
): ExplainabilityConfidenceLevel {
  if (score <= 0) return "unknown";
  if (score >= 90) return "very-high";
  if (score >= 75) return "high";
  if (score >= 55) return "medium";
  return "low";
}

export function buildConfidenceBreakdown(
  input: EngineeringExplanationInput,
  context: NormalizedExplainabilityContext,
  supportingCount: number,
  contradictingCount: number,
  historicalAvailabilityInput = 50
): ExplainabilityConfidenceBreakdown {
  const rcr = input.rootCauseReasoning;
  const cdc = input.crossDisciplineCorrelation;

  const evidence = Math.min(
    100,
    Math.round(supportingCount * 6 + rcr.reasoningChains.length * 8)
  );

  const ruleConsistency = Math.min(
    100,
    Math.round(
      (rcr.reasoningChains.length / 8) * 50 +
        (cdc.matchedRules.filter((r) => r.matched).length / 10) * 50
    )
  );

  const correlation = Math.min(
    100,
    Math.round(cdc.findings.length * 12 + cdc.overallConfidence * 0.3)
  );

  const disciplineAgreement = Math.round(
    context.disciplineScores.reduce((sum, d) => {
      return sum + (d.score < 75 ? d.confidence * 0.6 + 20 : d.confidence * 0.3);
    }, 0) / Math.max(1, context.disciplineScores.length)
  );

  const historicalAvailability = context.hasHistoricalTrend
    ? Math.min(100, historicalAvailabilityInput + 20)
    : historicalAvailabilityInput;

  const missingInfoPenalty = Math.min(
    100,
    contradictingCount * 8 +
      (context.hasHistoricalTrend ? 0 : 15) +
      (context.hasForecast ? 0 : 10)
  );
  const missingInformation = Math.max(0, 100 - missingInfoPenalty);

  const factors: ExplainabilityConfidenceFactor[] = [
    {
      factor: "evidence",
      weight: FACTOR_WEIGHTS.evidence,
      score: evidence,
      contribution: Math.round(evidence * FACTOR_WEIGHTS.evidence),
      label: "Evidence",
      description: `${supportingCount} supporting evidence items from reasoning, correlation, and disciplines.`,
    },
    {
      factor: "ruleConsistency",
      weight: FACTOR_WEIGHTS.ruleConsistency,
      score: ruleConsistency,
      contribution: Math.round(ruleConsistency * FACTOR_WEIGHTS.ruleConsistency),
      label: "Rule Consistency",
      description: `${rcr.reasoningChains.length} reasoning chains and ${cdc.matchedRules.filter((r) => r.matched).length} correlation rules matched.`,
    },
    {
      factor: "correlation",
      weight: FACTOR_WEIGHTS.correlation,
      score: correlation,
      contribution: Math.round(correlation * FACTOR_WEIGHTS.correlation),
      label: "Correlation",
      description: `${cdc.findings.length} cross-discipline findings support the conclusion.`,
    },
    {
      factor: "disciplineAgreement",
      weight: FACTOR_WEIGHTS.disciplineAgreement,
      score: disciplineAgreement,
      contribution: Math.round(
        disciplineAgreement * FACTOR_WEIGHTS.disciplineAgreement
      ),
      label: "Discipline Agreement",
      description: "Weighted agreement across combustion, feedwater, steam, and water treatment.",
    },
    {
      factor: "historicalAvailability",
      weight: FACTOR_WEIGHTS.historicalAvailability,
      score: historicalAvailability,
      contribution: Math.round(
        historicalAvailability * FACTOR_WEIGHTS.historicalAvailability
      ),
      label: "Historical Availability",
      description: context.hasHistoricalTrend
        ? "Historical trend data available for consistency check."
        : "No historical trend provided — confidence reduced.",
    },
    {
      factor: "missingInformation",
      weight: FACTOR_WEIGHTS.missingInformation,
      score: missingInformation,
      contribution: Math.round(
        missingInformation * FACTOR_WEIGHTS.missingInformation
      ),
      label: "Missing Information",
      description: `${contradictingCount} contradicting items; gaps reduce certainty.`,
    },
  ];

  const overallScore = Math.round(
    evidence * FACTOR_WEIGHTS.evidence +
      ruleConsistency * FACTOR_WEIGHTS.ruleConsistency +
      correlation * FACTOR_WEIGHTS.correlation +
      disciplineAgreement * FACTOR_WEIGHTS.disciplineAgreement +
      historicalAvailability * FACTOR_WEIGHTS.historicalAvailability +
      missingInformation * FACTOR_WEIGHTS.missingInformation
  );

  const adjusted = Math.max(
    0,
    Math.min(100, overallScore - contradictingCount * 2)
  );

  return {
    evidence,
    ruleConsistency,
    correlation,
    disciplineAgreement,
    historicalAvailability,
    missingInformation,
    overallScore: adjusted,
    level: deriveExplainabilityConfidenceLevel(adjusted),
    factors,
  };
}

export function findConfidenceBreakdown(
  breakdown: ExplainabilityConfidenceBreakdown
): ExplainabilityConfidenceFactor[] {
  return breakdown.factors;
}
