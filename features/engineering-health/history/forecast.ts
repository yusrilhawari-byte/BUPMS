/**
 * Deterministic forecast engine — historical trend only, no ML.
 * Implements ForecastEngine interface for future AI replacement.
 */

import {
  deriveHealthGrade,
  deriveHealthStatus,
} from "@/features/engineering-health/boiler-health/scoring";

import { FORECAST_CONFIG, FORECAST_STATUS_THRESHOLDS } from "./registry";
import { analyzeHealthTrend } from "./trend-analysis";
import type {
  ForecastEngine,
  ForecastHorizon,
  ForecastPoint,
  ForecastStatus,
  HealthForecast,
  HealthHistoryEntry,
  TrendDirection,
} from "./types";

function deriveForecastStatus(projectedDelta: number): ForecastStatus {
  const { improving, stableBand, degrading, criticalRisk } =
    FORECAST_STATUS_THRESHOLDS;
  if (projectedDelta <= criticalRisk) return "critical-risk";
  if (projectedDelta <= degrading) return "degrading";
  if (projectedDelta >= improving) return "improving";
  if (Math.abs(projectedDelta) <= stableBand) return "stable";
  return projectedDelta > 0 ? "improving" : "degrading";
}

function projectScore(
  currentScore: number,
  dailyRate: number,
  days: number
): number {
  const projected = currentScore + dailyRate * days;
  return Math.min(
    FORECAST_CONFIG.maxProjectedScore,
    Math.max(FORECAST_CONFIG.minProjectedScore, Math.round(projected))
  );
}

function buildForecastPoint(
  horizon: ForecastHorizon,
  currentScore: number,
  dailyRate: number,
  days: number,
  trendConfidence: number
): ForecastPoint {
  const projectedScore = projectScore(currentScore, dailyRate, days);
  const projectedDelta = projectedScore - currentScore;

  return {
    horizon,
    projectedScore,
    projectedGrade: deriveHealthGrade(projectedScore),
    projectedStatus: deriveHealthStatus(projectedScore),
    forecastStatus: deriveForecastStatus(projectedDelta),
    confidence: Math.max(50, Math.min(90, trendConfidence - days * 2)),
  };
}

export class DeterministicForecastEngine implements ForecastEngine {
  readonly engineId = FORECAST_CONFIG.engineId;

  forecast(
    history: HealthHistoryEntry[],
    currentScore: number
  ): HealthForecast {
    const trend = analyzeHealthTrend(history, "forecast window");
    const dailyRate =
      history.length >= 2
        ? (trend.delta / Math.max(1, history.length - 1)) *
          FORECAST_CONFIG.dailyTrendFactor
        : 0;

    const trendConfidence = Math.min(85, 70 + history.length * 2);

    const points: ForecastPoint[] = [
      buildForecastPoint("tomorrow", currentScore, dailyRate, 1, trendConfidence),
      buildForecastPoint("7-days", currentScore, dailyRate, 7, trendConfidence),
      buildForecastPoint("30-days", currentScore, dailyRate, 30, trendConfidence),
    ];

    const worstPoint = points.reduce((worst, p) =>
      p.projectedScore < worst.projectedScore ? p : worst
    );

    const forecastStatus = worstPoint.forecastStatus;
    const direction: TrendDirection = trend.direction;

    const interpretation = [
      `Deterministic forecast based on ${history.length} historical entries.`,
      `Projected 7-day score: ${points.find((p) => p.horizon === "7-days")?.projectedScore}/100.`,
      `Forecast status: ${forecastStatus}.`,
      trend.direction !== "stable"
        ? `Trend direction: ${trend.direction} (${trend.delta >= 0 ? "+" : ""}${trend.delta} points).`
        : "Trend stable — projection assumes continuation of current pattern.",
    ].join(" ");

    return {
      engine: this.engineId,
      direction,
      forecastStatus,
      confidence: Math.round(
        points.reduce((sum, p) => sum + p.confidence, 0) / points.length
      ),
      points,
      interpretation,
    };
  }
}

export const DEFAULT_FORECAST_ENGINE = new DeterministicForecastEngine();

export function runDeterministicForecast(
  history: HealthHistoryEntry[],
  currentScore: number
): HealthForecast {
  return DEFAULT_FORECAST_ENGINE.forecast(history, currentScore);
}
