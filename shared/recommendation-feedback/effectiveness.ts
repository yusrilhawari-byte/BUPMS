/**
 * Recommendation effectiveness classification.
 * Metadata scoring only — no AI learning implementation.
 */

import type { RecommendationEffectiveness } from "./types";

export const EFFECTIVENESS_LEVELS: RecommendationEffectiveness[] = [
  "unknown",
  "very-low",
  "low",
  "medium",
  "high",
  "very-high",
];

export const EFFECTIVENESS_LABELS: Record<
  RecommendationEffectiveness,
  string
> = {
  unknown: "Unknown",
  "very-low": "Very Low",
  low: "Low",
  medium: "Medium",
  high: "High",
  "very-high": "Very High",
};

/** Numeric score for analytics aggregation — metadata only. */
export const EFFECTIVENESS_SCORE: Record<RecommendationEffectiveness, number> = {
  unknown: 0,
  "very-low": 1,
  low: 2,
  medium: 3,
  high: 4,
  "very-high": 5,
};

export function isEffectivenessLevel(
  value: string
): value is RecommendationEffectiveness {
  return (EFFECTIVENESS_LEVELS as readonly string[]).includes(value);
}

export function compareEffectiveness(
  a: RecommendationEffectiveness,
  b: RecommendationEffectiveness
): number {
  return EFFECTIVENESS_SCORE[a] - EFFECTIVENESS_SCORE[b];
}

export function scoreToEffectiveness(
  score: number
): RecommendationEffectiveness {
  if (score >= 4.5) return "very-high";
  if (score >= 3.5) return "high";
  if (score >= 2.5) return "medium";
  if (score >= 1.5) return "low";
  if (score >= 0.5) return "very-low";
  return "unknown";
}

/**
 * Classify effectiveness from estimated vs actual benefit totals.
 * Uses recorded feedback values only — no business estimation logic.
 */
export function classifyEffectivenessFromBenefit(
  estimatedTotal: number | null,
  actualTotal: number | null
): RecommendationEffectiveness {
  if (estimatedTotal === null || actualTotal === null || estimatedTotal <= 0) {
    return actualTotal !== null && actualTotal > 0 ? "medium" : "unknown";
  }
  const ratio = actualTotal / estimatedTotal;
  if (ratio >= 0.9) return "very-high";
  if (ratio >= 0.7) return "high";
  if (ratio >= 0.5) return "medium";
  if (ratio >= 0.25) return "low";
  return "very-low";
}
