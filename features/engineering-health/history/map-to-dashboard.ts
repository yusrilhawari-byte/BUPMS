/**
 * Maps health timeline to Mission Control dashboard contracts.
 */

import type { IEvidenceTrend } from "@/shared/interfaces";

import { getTrendArrow, getTrendLabel } from "./registry";
import type { BoilerHealthTimelineResult } from "./types";

export type DashboardTimelineSummary = {
  healthTrendBadge: string;
  trendArrow: string;
  trendDirection: string;
  forecastBadge: string;
  forecastStatus: string;
  forecastConfidence: number;
  timelineHeadline: string;
  anomalyCount: number;
};

export function mapTimelineToDashboard(
  result: BoilerHealthTimelineResult
): DashboardTimelineSummary {
  const trendArrow = getTrendArrow(result.trend.direction);
  const trendLabel = getTrendLabel(result.trend.direction);
  const forecastHorizon = result.forecast.points.find(
    (p) => p.horizon === "7-days"
  );

  return {
    healthTrendBadge: `${trendLabel} ${trendArrow}`,
    trendArrow,
    trendDirection: result.trend.direction,
    forecastBadge: `Forecast: ${result.forecast.forecastStatus}`,
    forecastStatus: result.forecast.forecastStatus,
    forecastConfidence: result.forecast.confidence,
    timelineHeadline: result.summary.headline,
    anomalyCount: result.anomalies.length,
  };
}

export function mapTimelineToEvidenceTrend(
  result: BoilerHealthTimelineResult
): IEvidenceTrend {
  const healthSeries = result.timeline.points.map((p) => ({
    label: p.label,
    value: p.healthScore,
  }));

  const forecastPoint = result.forecast.points.find(
    (p) => p.horizon === "7-days"
  );

  return {
    series: [
      {
        key: "health-score",
        label: "Boiler Health Score",
        unit: "/100",
        color: "oklch(0.5 0.14 145)",
        data: healthSeries,
      },
    ],
    correlation: [
      `Trend: ${getTrendLabel(result.trend.direction)} (${result.trend.delta >= 0 ? "+" : ""}${result.trend.delta} pts)`,
      `Forecast 7d: ${forecastPoint?.projectedScore ?? "—"}/100 (${result.forecast.forecastStatus})`,
      result.anomalies.length > 0
        ? `Anomalies: ${result.anomalies.length} detected`
        : "No anomalies detected",
    ].join(" · "),
  };
}

export function enrichPlantHealthLabel(
  baseLabel: string,
  timeline: BoilerHealthTimelineResult
): string {
  const dashboard = mapTimelineToDashboard(timeline);
  return `${baseLabel} ${dashboard.trendArrow}`;
}
