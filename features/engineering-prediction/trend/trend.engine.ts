import type { PredictionTrend } from "@/features/engineering-prediction/types/prediction.types";
import { TREND_SLOPE_THRESHOLDS } from "@/features/engineering-prediction/constants/prediction-config";

/** Computes simple moving average over the last `window` values. */
export function computeMovingAverage(values: number[], window: number): number {
  if (values.length === 0) return 0;
  const size = Math.min(window, values.length);
  const slice = values.slice(-size);
  return slice.reduce((sum, v) => sum + v, 0) / slice.length;
}

/** Computes rolling average for each position in the series. */
export function computeRollingAverage(values: number[], window: number): number[] {
  if (values.length === 0) return [];
  return values.map((_, i) => {
    const start = Math.max(0, i - window + 1);
    const slice = values.slice(start, i + 1);
    return slice.reduce((sum, v) => sum + v, 0) / slice.length;
  });
}

/** Computes linear slope via least-squares regression. */
export function computeSlope(values: number[]): number {
  const n = values.length;
  if (n < 2) return 0;

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumXX += i * i;
  }

  const denominator = n * sumXX - sumX * sumX;
  if (denominator === 0) return 0;

  return (n * sumXY - sumX * sumY) / denominator;
}

/** Detects whether a threshold will be crossed given current value and slope. */
export function detectThresholdCrossing(
  current: number,
  threshold: number,
  slope: number
): boolean {
  if (current >= threshold) return true;
  if (slope <= 0) return false;
  const periodsToCross = (threshold - current) / slope;
  return periodsToCross > 0 && periodsToCross <= 12;
}

/** Estimates periods until threshold crossing. */
export function estimatePeriodsToThreshold(
  current: number,
  threshold: number,
  slope: number
): number | null {
  if (current >= threshold) return 0;
  if (slope <= 0) return null;
  return Math.ceil((threshold - current) / slope);
}

/** Determines trend direction from slope and volatility. */
export function computeTrendFromSlope(slope: number, values?: number[]): PredictionTrend {
  if (values && values.length >= 3) {
    const rolling = computeRollingAverage(values, 3);
    const deltas = rolling.slice(1).map((v, i) => Math.abs(v - rolling[i]));
    const avgDelta = deltas.reduce((s, d) => s + d, 0) / deltas.length;
    if (avgDelta > TREND_SLOPE_THRESHOLDS.volatile) return "VOLATILE";
  }

  if (slope > TREND_SLOPE_THRESHOLDS.increasing) return "INCREASING";
  if (slope < TREND_SLOPE_THRESHOLDS.decreasing) return "DECREASING";
  return "STABLE";
}

/** Computes standard deviation of a value series. */
export function computeStdDev(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  const variance = values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

export const trendEngine = {
  movingAverage: computeMovingAverage,
  rollingAverage: computeRollingAverage,
  slope: computeSlope,
  thresholdCrossing: detectThresholdCrossing,
  periodsToThreshold: estimatePeriodsToThreshold,
  trendFromSlope: computeTrendFromSlope,
  stdDev: computeStdDev,
};
