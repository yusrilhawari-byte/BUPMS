/**
 * Timeline builder — filters history by range.
 */

import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";

import { buildHealthHistoryFromResult, getHistoryPointLabel } from "./health-history";
import { TIMELINE_RANGE_CONFIG } from "./registry";
import type {
  BoilerHealthTimelineInput,
  HealthHistoryEntry,
  HealthTimeline,
  TimelinePoint,
  TimelineRange,
} from "./types";

function filterByRange(
  entries: HealthHistoryEntry[],
  range: TimelineRange,
  customStart?: string,
  customEnd?: string
): HealthHistoryEntry[] {
  if (entries.length === 0) return [];

  const latest = new Date(entries[entries.length - 1].timestamp);
  const config = TIMELINE_RANGE_CONFIG[range];

  if (range === "custom" && customStart && customEnd) {
    const start = new Date(customStart).getTime();
    const end = new Date(customEnd).getTime();
    return entries.filter((e) => {
      const t = new Date(e.timestamp).getTime();
      return t >= start && t <= end;
    });
  }

  if (range === "current") {
    return [entries[entries.length - 1]];
  }

  const hoursBack = config.hoursBack ?? 168;
  const cutoff = latest.getTime() - hoursBack * 60 * 60 * 1000;

  return entries.filter(
    (e) => new Date(e.timestamp).getTime() >= cutoff
  );
}

function toTimelinePoints(
  entries: HealthHistoryEntry[],
  baseDate: Date
): TimelinePoint[] {
  return entries.map((e) => ({
    timestamp: e.timestamp,
    label: getHistoryPointLabel(e.timestamp, baseDate),
    healthScore: e.healthScore,
    healthStatus: e.healthStatus,
  }));
}

export function buildHealthTimeline(
  current: BoilerHealthResult,
  input: BoilerHealthTimelineInput = {}
): HealthTimeline {
  const range = input.range ?? "7-days";
  const allHistory = buildHealthHistoryFromResult(current);
  const entries = filterByRange(
    allHistory,
    range,
    input.customStart,
    input.customEnd
  );
  const baseDate = new Date(current.timestamp);

  return {
    range,
    startTimestamp: entries[0]?.timestamp ?? current.timestamp,
    endTimestamp: entries[entries.length - 1]?.timestamp ?? current.timestamp,
    entries,
    points: toTimelinePoints(entries, baseDate),
  };
}

export function getFullHealthHistory(
  current: BoilerHealthResult
): HealthHistoryEntry[] {
  return buildHealthHistoryFromResult(current);
}
