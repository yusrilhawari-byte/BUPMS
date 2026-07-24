/**
 * Confidence aggregation from discipline results.
 */

import type { ConfidenceLevel, DisciplineScoreEntry } from "./types";

export function aggregateConfidenceScore(
  disciplineScores: DisciplineScoreEntry[]
): number {
  if (disciplineScores.length === 0) return 0;
  const totalWeight = disciplineScores.reduce((sum, d) => sum + d.weight, 0);
  if (totalWeight === 0) return 0;

  const weighted = disciplineScores.reduce(
    (sum, d) => sum + d.confidence * d.weight,
    0
  );
  return Math.round(weighted / totalWeight);
}

export function deriveConfidenceLevel(score: number): ConfidenceLevel {
  if (score >= 85) return "very-high";
  if (score >= 75) return "high";
  if (score >= 60) return "medium";
  return "low";
}

export function formatConfidenceLabel(level: ConfidenceLevel): string {
  const labels: Record<ConfidenceLevel, string> = {
    low: "Low",
    medium: "Medium",
    high: "High",
    "very-high": "Very High",
  };
  return labels[level];
}
