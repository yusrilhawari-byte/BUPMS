/**
 * Opportunity score calculation — weights from registry only.
 */

import {
  EXECUTION_DIFFICULTY_SCORES,
  FORECAST_STABILITY_SCORES,
  getScoreWeights,
  STABILITY_TREND_SCORES,
} from "./registry";
import type {
  NormalizedOpportunityContext,
  OpportunityCategory,
  OpportunityScoreWeights,
} from "./types";

export type OpportunityScoreInput = {
  potentialSavingScore: number;
  businessValueScore: number;
  confidence: number;
  category: OpportunityCategory;
  operationalRiskInverse: number;
  implementationCostInverse: number;
  paybackScore: number;
  context: NormalizedOpportunityContext;
};

export function calculateOpportunityScore(
  input: OpportunityScoreInput,
  weights: OpportunityScoreWeights = getScoreWeights()
): number {
  const executionDifficulty =
    EXECUTION_DIFFICULTY_SCORES[input.category] ?? 50;
  const executionEase = 100 - executionDifficulty;

  const healthStability = Math.min(100, input.context.healthScore);
  const timelineStability =
    STABILITY_TREND_SCORES[input.context.trendDirection] ?? 50;
  const forecastStability =
    FORECAST_STABILITY_SCORES[input.context.forecastStatus] ?? 50;

  const score =
    input.potentialSavingScore * weights.potentialSaving +
    input.businessValueScore * weights.businessValue +
    input.confidence * weights.engineeringConfidence +
    executionEase * weights.executionDifficulty +
    input.operationalRiskInverse * weights.operationalRisk +
    input.implementationCostInverse * weights.implementationCost +
    input.paybackScore * weights.paybackPotential +
    healthStability * weights.healthStability +
    timelineStability * weights.timelineStability +
    forecastStability * weights.forecastStability;

  return Math.round(Math.max(0, Math.min(100, score)));
}

export function deriveOpportunityStatus(
  topScore: number,
  queueSize: number
): import("./types").OpportunityStatus {
  if (queueSize === 0 || topScore < 20) return "NONE";
  if (topScore >= 85) return "EXCELLENT";
  if (topScore >= 70) return "HIGH";
  if (topScore >= 50) return "MEDIUM";
  return "LOW";
}

export function scoreBusinessValue(
  impact: import("../business/impact-types").BusinessImpactEstimate | null
): number {
  if (!impact) return 30;
  const severity: Record<string, number> = {
    Low: 30,
    Moderate: 55,
    High: 75,
    Critical: 90,
  };
  const base = severity[impact.severityLabel] ?? 40;
  const annual = impact.annualProjection ?? 0;
  const bonus = annual > 0 ? Math.min(15, Math.round(annual / 50000)) : 0;
  return Math.min(100, base + bonus);
}

export function scorePotentialSaving(
  savingText: string | null,
  businessValueScore: number
): number {
  if (!savingText) return businessValueScore * 0.6;
  const lower = savingText.toLowerCase();
  if (lower.includes("immediate")) return 90;
  if (lower.includes("%")) {
    const match = lower.match(/(\d+)/);
    const pct = match ? parseInt(match[1], 10) : 5;
    return Math.min(100, pct * 12);
  }
  return 55;
}

export function scorePayback(roiText: string | null): number {
  if (!roiText) return 50;
  const lower = roiText.toLowerCase();
  if (lower.includes("immediate")) return 95;
  if (lower.includes("< 3") || lower.includes("<3")) return 85;
  if (lower.includes("< 6") || lower.includes("<6")) return 70;
  if (lower.includes("< 12") || lower.includes("<12")) return 55;
  if (lower.includes("long")) return 30;
  return 45;
}

export function buildWeightTrace(
  weights: OpportunityScoreWeights = getScoreWeights()
): string[] {
  return Object.entries(weights).map(([k, v]) => `${k}=${v}`);
}

export function deriveOpportunityConfidence(
  context: NormalizedOpportunityContext,
  itemConfidence: number
): number {
  return Math.round(
    itemConfidence * 0.5 +
      context.healthConfidence * 0.25 +
      (context.healthScore >= 75 ? 80 : 50) * 0.25
  );
}
