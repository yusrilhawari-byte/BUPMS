/**
 * Root Cause Reasoning confidence engine.
 * Seven-factor deterministic confidence calculation.
 */

import type {
  NormalizedReasoningContext,
  ReasoningConfidenceBreakdown,
  ReasoningConfidenceLevel,
  ReasoningDisciplineId,
} from "./types";
import { deriveConfidenceLevel } from "./hypothesis";

export function calculateHypothesisConfidence(
  rawScore: number,
  supportingCount: number,
  contradictingCount: number,
  supportingDisciplines: ReasoningDisciplineId[],
  context: NormalizedReasoningContext,
  historicalConsistency = 50
): { score: number; level: ReasoningConfidenceLevel } {
  const evidenceCompleteness = Math.min(
    100,
    supportingCount * 15 + (rawScore > 0 ? 20 : 0)
  );

  const ruleConsistency = Math.min(100, rawScore);

  const crossDisciplineAgreement = Math.min(
    100,
    supportingDisciplines.reduce((sum, id) => {
      const conf = context.disciplineConfidences[id] ?? 0;
      const score = context.disciplineScores[id] ?? 100;
      return sum + (score < 75 ? conf * 0.5 + 25 : conf * 0.2);
    }, 0) / Math.max(1, supportingDisciplines.length)
  );

  const signalAgreement = Math.min(
    100,
    supportingCount * 12 - contradictingCount * 8
  );

  const dataCompleteness = Math.min(
    100,
    Math.round(
      (context.degradedCapabilities.length +
        context.correlationFindings.length) *
        8
    )
  );

  const forecastConsistency =
    context.forecastDirection?.includes("degrading") ||
    context.forecastDirection?.includes("critical")
      ? 80
      : context.forecastDirection?.includes("stable")
        ? 60
        : 50;

  const overallScore = Math.round(
    evidenceCompleteness * 0.18 +
      ruleConsistency * 0.2 +
      historicalConsistency * 0.1 +
      crossDisciplineAgreement * 0.18 +
      signalAgreement * 0.14 +
      dataCompleteness * 0.1 +
      forecastConsistency * 0.1
  );

  const adjusted = Math.max(0, Math.min(100, overallScore - contradictingCount * 3));

  return {
    score: adjusted,
    level: deriveConfidenceLevel(adjusted),
  };
}

export function buildOverallConfidenceBreakdown(
  context: NormalizedReasoningContext,
  supportingCount: number,
  contradictingCount: number,
  activeChainCount: number,
  historicalConsistency = 50
): ReasoningConfidenceBreakdown {
  const evidenceCompleteness = Math.min(
    100,
    Math.round(supportingCount * 8 + activeChainCount * 10)
  );

  const ruleConsistency = Math.min(
    100,
    activeChainCount * 12 + context.correlationFindings.length * 8
  );

  const crossDisciplineAgreement = Math.round(
    Object.values(context.disciplineConfidences).reduce((s, c) => s + c, 0) /
      4
  );

  const signalAgreement = Math.min(
    100,
    Math.round(context.signalCodes.length * 4)
  );

  const dataCompleteness = Math.min(
    100,
    Math.round(
      ((context.degradedCapabilities.length +
        context.findings.length) /
        30) *
        100
    )
  );

  const forecastConsistency =
    context.forecastDirection?.includes("degrading") ||
    context.forecastDirection?.includes("critical")
      ? 75
      : context.forecastDirection
        ? 60
        : 50;

  const overallScore = Math.round(
    evidenceCompleteness * 0.18 +
      ruleConsistency * 0.2 +
      historicalConsistency * 0.1 +
      crossDisciplineAgreement * 0.18 +
      signalAgreement * 0.14 +
      dataCompleteness * 0.1 +
      forecastConsistency * 0.1
  );

  const adjusted = Math.max(
    0,
    Math.min(100, overallScore - contradictingCount * 2)
  );

  return {
    evidenceCompleteness,
    ruleConsistency,
    historicalConsistency,
    crossDisciplineAgreement,
    signalAgreement,
    dataCompleteness,
    forecastConsistency,
    overallScore: adjusted,
    level: deriveConfidenceLevel(adjusted),
  };
}
