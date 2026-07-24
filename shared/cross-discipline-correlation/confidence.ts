/**
 * Cross discipline correlation confidence calculation.
 */

import type {
  CrossDisciplineConfidenceBreakdown,
  CrossDisciplineConfidenceLevel,
  NormalizedCrossDisciplineContext,
  RuleEvaluationResult,
} from "./types";

export function deriveCrossDisciplineConfidenceLevel(
  score: number
): CrossDisciplineConfidenceLevel {
  if (score <= 0) return "unknown";
  if (score >= 90) return "very-high";
  if (score >= 75) return "high";
  if (score >= 55) return "medium";
  return "low";
}

function evidenceCompletenessFromResult(result: RuleEvaluationResult): number {
  return Math.min(
    100,
    result.supportingCapabilities.length * 20 +
      result.supportingSignals.length * 10 +
      result.supportingKpis.length * 5
  );
}

export function calculateFindingConfidence(
  result: RuleEvaluationResult,
  context: NormalizedCrossDisciplineContext,
  historicalConsistency = 50
): { score: number; level: CrossDisciplineConfidenceLevel } {
  const evidenceCompleteness = evidenceCompletenessFromResult(result);

  const disciplineConfidence = Math.round(
    result.supportingDisciplines.reduce((sum, id) => {
      const disc = context.disciplines.find((d) => d.disciplineId === id);
      return sum + (disc?.confidence ?? 0);
    }, 0) / Math.max(1, result.supportingDisciplines.length)
  );

  const signalConsistency =
    result.supportingSignals.length > 0
      ? Math.min(100, result.supportingSignals.length * 25)
      : 60;

  const ruleConsistency = result.matched ? 90 : 0;
  const supportingDisciplinesScore = Math.min(
    100,
    result.supportingDisciplines.length * 30
  );

  const overallScore = Math.round(
    evidenceCompleteness * 0.2 +
      disciplineConfidence * 0.25 +
      historicalConsistency * 0.1 +
      signalConsistency * 0.15 +
      ruleConsistency * 0.15 +
      supportingDisciplinesScore * 0.15
  );

  return {
    score: overallScore,
    level: deriveCrossDisciplineConfidenceLevel(overallScore),
  };
}

export function buildOverallConfidenceBreakdown(
  context: NormalizedCrossDisciplineContext,
  matchedResults: RuleEvaluationResult[],
  historicalConsistency = 50
): CrossDisciplineConfidenceBreakdown {
  const matched = matchedResults.filter((r) => r.matched);
  const evidenceCompleteness = Math.min(
    100,
    Math.round((context.allCapabilities.length / 36) * 100)
  );
  const disciplineConfidence = Math.round(
    context.disciplines.reduce((s, d) => s + d.confidence, 0) /
      context.disciplines.length
  );
  const signalConsistency = Math.min(
    100,
    Math.round((context.allSignalCodes.length / 40) * 100)
  );
  const ruleConsistency =
    matchedResults.length > 0
      ? Math.round((matched.length / matchedResults.length) * 100)
      : 0;
  const supportingDisciplines = Math.min(
    100,
    new Set(matched.flatMap((r) => r.supportingDisciplines)).size * 25
  );

  const overallScore = Math.round(
    evidenceCompleteness * 0.2 +
      disciplineConfidence * 0.25 +
      historicalConsistency * 0.1 +
      signalConsistency * 0.15 +
      ruleConsistency * 0.15 +
      supportingDisciplines * 0.15
  );

  return {
    evidenceCompleteness,
    disciplineConfidence,
    historicalConsistency,
    signalConsistency,
    ruleConsistency,
    supportingDisciplines,
    overallScore,
    level: deriveCrossDisciplineConfidenceLevel(overallScore),
  };
}
