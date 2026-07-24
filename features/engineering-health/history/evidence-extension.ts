/**
 * Timeline evidence extension for Health Evidence Package.
 */

import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";

import type {
  BoilerHealthTimelineResult,
  TimelineEvidenceExtension,
} from "./types";

export function buildTimelineEvidenceExtension(
  timeline: BoilerHealthTimelineResult
): TimelineEvidenceExtension {
  const forecast7d = timeline.forecast.points.find((p) => p.horizon === "7-days");

  return {
    historicalTrend: timeline.trend.interpretation,
    forecast: [
      `Tomorrow: ${timeline.forecast.points.find((p) => p.horizon === "tomorrow")?.projectedScore}/100`,
      `7 Days: ${forecast7d?.projectedScore}/100 (${forecast7d?.forecastStatus})`,
      `30 Days: ${timeline.forecast.points.find((p) => p.horizon === "30-days")?.projectedScore}/100`,
      `Engine: ${timeline.forecast.engine} · Confidence: ${timeline.forecast.confidence}%`,
    ].join(" · "),
    trendInterpretation: [
      timeline.summary.headline,
      timeline.summary.trendLabel,
      timeline.summary.forecastLabel,
      timeline.anomalies.length > 0
        ? `Anomalies: ${timeline.anomalies.map((a) => a.description).join("; ")}`
        : "No anomalies in observation window.",
    ].join(" "),
  };
}

export function enrichHealthDrawerEvidence(
  baseObservation: string,
  timeline: BoilerHealthTimelineResult
): string {
  const ext = buildTimelineEvidenceExtension(timeline);
  return [
    baseObservation,
    `Historical Trend: ${ext.historicalTrend}`,
    `Forecast: ${ext.forecast}`,
    `Trend Interpretation: ${ext.trendInterpretation}`,
  ].join(" ");
}

export function enrichHealthEvidencePackage(
  health: BoilerHealthResult,
  timeline: BoilerHealthTimelineResult
): BoilerHealthResult["evidencePackage"] & TimelineEvidenceExtension {
  const ext = buildTimelineEvidenceExtension(timeline);
  return {
    ...health.evidencePackage,
    ...ext,
  };
}
