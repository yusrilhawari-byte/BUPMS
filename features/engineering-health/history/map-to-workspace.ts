/**
 * Maps health timeline to Boiler Workspace data contracts.
 */

import type { HealthStatus } from "@/shared/interfaces";

import { buildAnomalySummary } from "./anomaly";
import { getTrendArrow, getTrendLabel } from "./registry";
import type { BoilerHealthTimelineResult } from "./types";

export type WorkspaceTimelineSummary = {
  rangeLabel: string;
  trendDirection: string;
  trendArrow: string;
  trendDelta: number;
  trendInterpretation: string;
  forecastStatus: string;
  forecast7DayScore: number;
  forecastConfidence: number;
  forecastInterpretation: string;
  anomalySummary: string;
  anomalyCount: number;
  timelinePoints: { label: string; score: number; status: HealthStatus }[];
  headline: string;
};

function mapStatusToUi(
  status: string
): HealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "warning";
  return "healthy";
}

export function mapTimelineToWorkspace(
  result: BoilerHealthTimelineResult
): WorkspaceTimelineSummary {
  const forecast7d = result.forecast.points.find((p) => p.horizon === "7-days");

  return {
    rangeLabel: result.timeline.range,
    trendDirection: getTrendLabel(result.trend.direction),
    trendArrow: getTrendArrow(result.trend.direction),
    trendDelta: result.trend.delta,
    trendInterpretation: result.trend.interpretation,
    forecastStatus: result.forecast.forecastStatus,
    forecast7DayScore: forecast7d?.projectedScore ?? result.timeline.points.at(-1)?.healthScore ?? 0,
    forecastConfidence: result.forecast.confidence,
    forecastInterpretation: result.forecast.interpretation,
    anomalySummary: buildAnomalySummary(result.anomalies),
    anomalyCount: result.anomalies.length,
    timelinePoints: result.timeline.points.map((p) => ({
      label: p.label,
      score: p.healthScore,
      status: mapStatusToUi(p.healthStatus),
    })),
    headline: result.summary.headline,
  };
}
