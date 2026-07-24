/**
 * Operational priority score calculation.
 * Weights from registry only — no hardcoded values.
 */

import {
  FORECAST_SEVERITY_SCORES,
  getRankingWeights,
  HEALTH_STATUS_SCORES,
  RISK_LEVEL_SCORES,
  SIGNAL_SEVERITY_SCORES,
  TREND_SEVERITY_SCORES,
} from "./registry";
import type {
  NormalizedOperationalContext,
  OperationalRiskLevel,
  RankingFactorWeights,
} from "./types";

export type PriorityScoreInput = {
  engineeringRisk: OperationalRiskLevel;
  businessImpactScore: number;
  confidence: number;
  trendDirection: string;
  forecastStatus: string;
  healthScore: number;
  signalSeverity: string;
  supportingDisciplineCount: number;
};

function scoreFromHealth(healthScore: number): number {
  return Math.max(0, Math.min(100, 100 - healthScore));
}

function scoreFromDisciplines(count: number): number {
  return Math.min(100, count * 20);
}

export function calculatePriorityScore(
  input: PriorityScoreInput,
  weights: RankingFactorWeights = getRankingWeights()
): number {
  const engineeringRisk =
    RISK_LEVEL_SCORES[input.engineeringRisk] ?? 50;
  const businessImpact = Math.min(100, input.businessImpactScore);
  const confidence = Math.min(100, input.confidence);
  const timelineTrend =
    TREND_SEVERITY_SCORES[input.trendDirection] ?? 30;
  const forecastSeverity =
    FORECAST_SEVERITY_SCORES[input.forecastStatus] ?? 40;
  const healthInversion = scoreFromHealth(input.healthScore);
  const signalSeverity =
    SIGNAL_SEVERITY_SCORES[input.signalSeverity] ?? 10;
  const supportingDisciplines = scoreFromDisciplines(
    input.supportingDisciplineCount
  );

  const score =
    engineeringRisk * weights.engineeringRisk +
    businessImpact * weights.businessImpact +
    confidence * weights.confidence +
    timelineTrend * weights.timelineTrend +
    forecastSeverity * weights.forecastSeverity +
    healthInversion * weights.healthScore +
    signalSeverity * weights.signalSeverity +
    supportingDisciplines * weights.supportingDisciplines;

  return Math.round(Math.max(0, Math.min(100, score)));
}

export function derivePriorityLevel(score: number): import("./types").OperationalPriorityLevel {
  if (score >= 85) return "P1";
  if (score >= 70) return "P2";
  if (score >= 55) return "P3";
  if (score >= 40) return "P4";
  if (score >= 25) return "P5";
  return "P6";
}

export function deriveCategoryFromLevel(
  level: import("./types").OperationalPriorityLevel
): import("./types").OperationalPriorityCategory {
  const map: Record<
    import("./types").OperationalPriorityLevel,
    import("./types").OperationalPriorityCategory
  > = {
    P1: "immediate",
    P2: "today",
    P3: "next-shift",
    P4: "maintenance",
    P5: "observe",
    P6: "future-improvement",
  };
  return map[level];
}

export function buildWeightTrace(
  input: PriorityScoreInput,
  weights: RankingFactorWeights = getRankingWeights()
): string[] {
  return [
    `engineeringRisk=${input.engineeringRisk} weight=${weights.engineeringRisk}`,
    `businessImpact=${input.businessImpactScore} weight=${weights.businessImpact}`,
    `confidence=${input.confidence} weight=${weights.confidence}`,
    `timelineTrend=${input.trendDirection} weight=${weights.timelineTrend}`,
    `forecast=${input.forecastStatus} weight=${weights.forecastSeverity}`,
    `healthScore=${input.healthScore} weight=${weights.healthScore}`,
    `signalSeverity=${input.signalSeverity} weight=${weights.signalSeverity}`,
    `disciplines=${input.supportingDisciplineCount} weight=${weights.supportingDisciplines}`,
  ];
}

export function scoreBusinessImpact(
  severityLabel: string,
  dailyCost: number | null
): number {
  const base: Record<string, number> = {
    Critical: 95,
    High: 75,
    Moderate: 50,
    Low: 25,
  };
  const severityScore = base[severityLabel] ?? 40;
  const costBonus =
    dailyCost && dailyCost > 0
      ? Math.min(20, Math.round(dailyCost / 100))
      : 0;
  return Math.min(100, severityScore + costBonus);
}

export function deriveOperationalConfidence(
  context: NormalizedOperationalContext,
  itemConfidence: number
): number {
  return Math.round(
    itemConfidence * 0.5 +
      context.healthConfidence * 0.2 +
      context.forecastConfidence * 0.15 +
      (context.trendDirection === "declining" ||
      context.trendDirection === "rapid-decline"
        ? 70
        : 50) *
        0.15
  );
}
