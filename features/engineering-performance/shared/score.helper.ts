import type { CalculationStatus } from "@/features/engineering-calculation/types/calculation.types";
import type { HealthCategory } from "@/features/engineering-performance/types/performance.types";
import {
  HEALTH_CATEGORY_BOUNDARIES,
  STATUS_SCORE_MAP,
} from "@/features/engineering-performance/constants/performance-config";

/** Maps calculation status to numeric score. */
export function statusToScore(status: CalculationStatus): number {
  return STATUS_SCORE_MAP[status];
}

/** Computes average health score from status scores. */
export function averageScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((acc, score) => acc + score, 0);
  return Math.round((sum / scores.length) * 100) / 100;
}

/** Maps numeric health score to category. */
export function scoreToHealthCategory(score: number): HealthCategory {
  if (score >= HEALTH_CATEGORY_BOUNDARIES.excellent) return "Excellent";
  if (score >= HEALTH_CATEGORY_BOUNDARIES.good) return "Good";
  if (score >= HEALTH_CATEGORY_BOUNDARIES.fair) return "Fair";
  if (score >= HEALTH_CATEGORY_BOUNDARIES.poor) return "Poor";
  return "Critical";
}

/** Computes deviation from target (absolute). */
export function computeDeviation(value: number, target: number): number {
  return Math.round((value - target) * 100) / 100;
}

/** Computes percent deviation from target. */
export function computePercentDeviation(value: number, target: number): number {
  if (target === 0) return 0;
  return Math.round(((value - target) / target) * 10000) / 100;
}

/** Clamps value between min and max. */
export function clampScore(value: number, min = 0, max = 100): number {
  return Math.min(Math.max(value, min), max);
}

/** Determines worst status from a list. */
export function worstStatus(statuses: CalculationStatus[]): CalculationStatus {
  const order: CalculationStatus[] = [
    "CRITICAL",
    "WARNING",
    "UNKNOWN",
    "GOOD",
    "EXCELLENT",
  ];

  for (const status of order) {
    if (statuses.includes(status)) return status;
  }

  return "UNKNOWN";
}

/** Maps health score to overall calculation status. */
export function scoreToOverallStatus(score: number): CalculationStatus {
  if (score >= 90) return "EXCELLENT";
  if (score >= 75) return "GOOD";
  if (score >= 55) return "WARNING";
  return "CRITICAL";
}

/** Maps overall status to rating letter. */
export function statusToRating(
  status: CalculationStatus
): import("@/features/engineering-calculation/types/calculation.types").CalculationRating {
  switch (status) {
    case "EXCELLENT":
      return "A";
    case "GOOD":
      return "B";
    case "WARNING":
      return "C";
    case "CRITICAL":
      return "D";
    default:
      return "E";
  }
}
