/**
 * Probability interpretation — registry driven.
 */

import {
  escalateProbability,
  FORECAST_PROBABILITY_SCORES,
  getScoreWeights,
  PROBABILITY_SCORES,
  resolveProbability,
  SEVERITY_SCORES,
  TREND_PROBABILITY_SCORES,
} from "./registry";
import type { EmergingRisk, RadarProbability, NormalizedRiskContext } from "./types";

export function determineProbability(
  context: NormalizedRiskContext,
  patternBase?: RadarProbability
): { probability: RadarProbability; ruleId: string } {
  const resolved = resolveProbability(
    context.trendDirection,
    context.forecastStatus,
    context.situation
  );
  if (patternBase) {
    return {
      probability: escalateProbability(resolved.probability, patternBase),
      ruleId: resolved.ruleId,
    };
  }
  return resolved;
}

export function calculateEmergingScore(
  severity: import("./types").RadarSeverity,
  probability: RadarProbability,
  confidence: number,
  trendDirection: string,
  forecastStatus: string
): number {
  const weights = getScoreWeights();
  const sevScore = SEVERITY_SCORES[severity];
  const probScore = PROBABILITY_SCORES[probability];
  const trendScore = TREND_PROBABILITY_SCORES[trendDirection] ?? 40;
  const forecastScore = FORECAST_PROBABILITY_SCORES[forecastStatus] ?? 40;

  const score =
    sevScore * weights.severity +
    probScore * weights.probability +
    confidence * weights.confidence +
    trendScore * weights.timelineTrend +
    forecastScore * weights.forecast;

  return Math.round(Math.max(0, Math.min(100, score)));
}

export function maxProbability(probabilities: RadarProbability[]): RadarProbability {
  const order: RadarProbability[] = ["unlikely", "possible", "likely", "very-likely"];
  let max: RadarProbability = "unlikely";
  for (const p of probabilities) {
    if (order.indexOf(p) > order.indexOf(max)) max = p;
  }
  return max;
}

export function rankEmergingRisks(risks: EmergingRisk[]): EmergingRisk[] {
  return [...risks].sort((a, b) => b.emergingScore - a.emergingScore);
}
