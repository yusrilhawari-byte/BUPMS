import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type { TrendDirection, TrendResult } from "@/features/engineering-performance/types/performance.types";
import {
  DEFAULT_TREND_WINDOW,
  TREND_SLOPE_THRESHOLD,
} from "@/features/engineering-performance/constants/performance-config";
import {
  extractHistoricalValues,
  groupHistoricalByFormula,
} from "@/features/engineering-performance/shared/result-index.helper";

function computeSlope(values: number[]): number {
  const n = values.length;
  if (n < 2) return 0;

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;

  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumX2 += i * i;
  }

  const denominator = n * sumX2 - sumX * sumX;
  if (denominator === 0) return 0;

  return (n * sumXY - sumX * sumY) / denominator;
}

function classifyDirection(slope: number): TrendDirection {
  if (Math.abs(slope) <= TREND_SLOPE_THRESHOLD) return "Stable";
  if (slope > 0) return "Increasing";
  if (slope < 0) return "Decreasing";
  return "Unknown";
}

function computeMovingAverage(values: number[], windowSize: number): number | null {
  if (values.length === 0) return null;
  const window = values.slice(-windowSize);
  return window.reduce((acc, v) => acc + v, 0) / window.length;
}

function computeRollingAverage(values: number[], windowSize: number): number | null {
  if (values.length < 2) return null;
  const effectiveWindow = Math.min(windowSize, values.length);
  const window = values.slice(-effectiveWindow);
  return window.reduce((acc, v) => acc + v, 0) / window.length;
}

/**
 * Analyzes historical CalculationResult snapshots for trend direction.
 * Designed to accept historical[][] without database dependency.
 */
export function analyzeTrends(
  historical: CalculationResult[][],
  windowSize = DEFAULT_TREND_WINDOW
): TrendResult[] {
  if (!historical || historical.length === 0) return [];

  const grouped = groupHistoricalByFormula(historical);
  const trends: TrendResult[] = [];

  for (const [formulaName] of grouped) {
    const values = extractHistoricalValues(historical, formulaName);
    if (values.length === 0) continue;

    const slope = computeSlope(values);
    trends.push({
      formulaName,
      direction: classifyDirection(slope),
      rollingTrend: computeRollingAverage(values, windowSize),
      movingTrend: computeMovingAverage(values, windowSize),
      slope: Math.round(slope * 10000) / 10000,
      sampleCount: values.length,
    });
  }

  return trends;
}

/** Analyzes trend for a single formula from current + historical values. */
export function analyzeSingleTrend(
  formulaName: string,
  current: CalculationResult,
  historical: CalculationResult[][]
): TrendResult {
  const values = [...extractHistoricalValues(historical, formulaName), current.value];
  const slope = computeSlope(values);

  return {
    formulaName,
    direction: classifyDirection(slope),
    rollingTrend: computeRollingAverage(values, DEFAULT_TREND_WINDOW),
    movingTrend: computeMovingAverage(values, DEFAULT_TREND_WINDOW),
    slope: Math.round(slope * 10000) / 10000,
    sampleCount: values.length,
  };
}

export const trendEngine = {
  name: "trend-engine",
  analyze: analyzeTrends,
};
