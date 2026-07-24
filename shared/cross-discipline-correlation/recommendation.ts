/**
 * Cross discipline executive recommendation builder.
 */

import type {
  CrossDisciplineCorrelationFinding,
  CrossDisciplineExecutiveRecommendation,
  CrossDisciplinePriority,
} from "./types";

const PRIORITY_ORDER: CrossDisciplinePriority[] = [
  "immediate",
  "high",
  "medium",
  "low",
  "observation",
];

export function buildExecutiveRecommendation(
  findings: CrossDisciplineCorrelationFinding[],
  businessImpactSummary: string
): CrossDisciplineExecutiveRecommendation {
  const sorted = [...findings].sort(
    (a, b) =>
      PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority)
  );

  const primary = sorted[0];

  return {
    priority: primary?.priority ?? "observation",
    primaryAction:
      primary?.recommendedAction ??
      "Continue routine cross-discipline monitoring.",
    secondaryActions: sorted.slice(1, 4).map((f) => `${f.title}: ${f.recommendedAction}`),
    rootCauseCandidates: sorted.map((f) => f.rootCauseLabel),
    verificationSteps: sorted.slice(0, 3).map((f) => f.recommendedVerification),
    businessImpactSummary,
  };
}
