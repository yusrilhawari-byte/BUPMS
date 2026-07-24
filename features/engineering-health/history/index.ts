/**
 * Boiler Health Timeline & Forecast orchestrator.
 *
 * Consumes BoilerHealthResult only — never recalculates health score.
 */

import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import {
  deriveConfidenceLevel,
} from "@/features/engineering-health/boiler-health/confidence";

import { detectHealthAnomalies, buildAnomalySummary } from "./anomaly";
import { DEFAULT_FORECAST_ENGINE } from "./forecast";
import { getTrendArrow, getTrendLabel } from "./registry";
import { analyzeHealthTrend } from "./trend-analysis";
import { buildHealthTimeline } from "./timeline";
import type {
  BoilerHealthTimelineInput,
  BoilerHealthTimelineResult,
  ForecastEngine,
  TimelineSummary,
} from "./types";

function buildTimelineSummary(
  trendLabel: string,
  forecastLabel: string,
  anomalyCount: number,
  boilerName: string,
  score: number
): TimelineSummary {
  return {
    headline: `${boilerName} health ${score}/100 — ${trendLabel} over observation window.`,
    trendLabel,
    forecastLabel,
    anomalyCount,
  };
}

export function runBoilerHealthTimeline(
  health: BoilerHealthResult,
  input: BoilerHealthTimelineInput = {},
  forecastEngine: ForecastEngine = DEFAULT_FORECAST_ENGINE
): BoilerHealthTimelineResult {
  const timeline = buildHealthTimeline(health, input);
  const rangeLabel = timeline.range;

  const trend = analyzeHealthTrend(
    timeline.entries,
    rangeLabel.replace("-", " ")
  );

  const forecast = forecastEngine.forecast(
    timeline.entries,
    health.overallHealthScore
  );

  const anomalies = detectHealthAnomalies(timeline.entries);

  const trendLabel = `${getTrendLabel(trend.direction)} ${getTrendArrow(trend.direction)} (${trend.delta >= 0 ? "+" : ""}${trend.delta})`;
  const forecast7d = forecast.points.find((p) => p.horizon === "7-days");
  const forecastLabel = `7-day forecast: ${forecast7d?.projectedScore}/100 — ${forecast.forecastStatus}`;

  const summary = buildTimelineSummary(
    trendLabel,
    forecastLabel,
    anomalies.length,
    health.boilerName,
    health.overallHealthScore
  );

  const confidenceScore = Math.round(
    (health.confidenceScore + forecast.confidence) / 2
  );

  return {
    equipmentId: health.equipmentId,
    boilerName: health.boilerName,
    generatedAt: new Date().toISOString(),
    timeline,
    trend,
    forecast,
    anomalies,
    summary,
    confidence: deriveConfidenceLevel(confidenceScore),
    confidenceScore,
  };
}

export { DEFAULT_FORECAST_ENGINE, DeterministicForecastEngine } from "./forecast";
export type { ForecastEngine } from "./types";
export { buildTimelineEvidenceExtension, enrichHealthDrawerEvidence } from "./evidence-extension";
export { mapTimelineToDashboard, mapTimelineToEvidenceTrend, enrichPlantHealthLabel } from "./map-to-dashboard";
export { mapTimelineToWorkspace } from "./map-to-workspace";
export type {
  BoilerHealthTimelineInput,
  BoilerHealthTimelineResult,
  HealthHistoryEntry,
  HealthTimeline,
  TrendAnalysis,
  HealthForecast,
  HealthAnomaly,
  TimelineEvidenceExtension,
} from "./types";
