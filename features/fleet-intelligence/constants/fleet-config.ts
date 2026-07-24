import type { BenchmarkMetricType, RankingCategory } from "@/features/fleet-intelligence/types/fleet.types";

/** Maximum summary lines. */
export const MAX_FLEET_SUMMARY_LINES = 10;

/** Minimum plants for fleet analysis. */
export const MIN_FLEET_PLANT_COUNT = 1;

/** Benchmark metric weights for overall score. */
export const BENCHMARK_WEIGHTS: Record<BenchmarkMetricType, number> = {
  FUEL_EFFICIENCY: 0.12,
  STEAM_PRODUCTION: 0.12,
  BOILER_HEALTH: 0.15,
  OPTIMIZATION_SCORE: 0.15,
  SAFETY: 0.18,
  AVAILABILITY: 0.1,
  RELIABILITY: 0.1,
  OVERALL: 0.08,
};

/** Ranking categories in processing order. */
export const RANKING_CATEGORIES: RankingCategory[] = [
  "OVERALL",
  "FUEL",
  "HEALTH",
  "RELIABILITY",
  "SAFETY",
];

/** Benchmark metrics in processing order. */
export const BENCHMARK_METRICS: BenchmarkMetricType[] = [
  "FUEL_EFFICIENCY",
  "STEAM_PRODUCTION",
  "BOILER_HEALTH",
  "OPTIMIZATION_SCORE",
  "SAFETY",
  "AVAILABILITY",
  "RELIABILITY",
  "OVERALL",
];

/** KPI target defaults. */
export const KPI_TARGETS = {
  fleetHealth: 80,
  fleetOptimization: 75,
  fleetConfidence: 78,
  syncRate: 95,
  safetyScore: 85,
  availability: 90,
  reliability: 88,
} as const;

/** Risk severity thresholds. */
export const RISK_SEVERITY_THRESHOLDS = {
  critical: 80,
  high: 60,
  medium: 40,
} as const;

/** Best practice minimum improvement threshold. */
export const BEST_PRACTICE_MIN_IMPROVEMENT = 5;
