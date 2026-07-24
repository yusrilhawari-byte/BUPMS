/**
 * Health history registry — thresholds and configuration.
 * No hardcoded values in analysis engines.
 */

import type { TimelineRange, TrendDirection } from "./types";

export const TIMELINE_RANGE_CONFIG: Record<
  TimelineRange,
  { label: string; hoursBack: number | null }
> = {
  current: { label: "Current", hoursBack: 0 },
  "24-hours": { label: "24 Hours", hoursBack: 24 },
  "7-days": { label: "7 Days", hoursBack: 168 },
  "30-days": { label: "30 Days", hoursBack: 720 },
  "90-days": { label: "90 Days", hoursBack: 2160 },
  custom: { label: "Custom Range", hoursBack: null },
};

export const TREND_THRESHOLDS = {
  improvingDelta: 2,
  decliningDelta: -2,
  rapidDeclineDelta: -5,
  recoveredMinDelta: 4,
  stableBand: 1.5,
} as const;

export const FORECAST_CONFIG = {
  engineId: "deterministic-trend-v1",
  tomorrowHours: 24,
  sevenDayHours: 168,
  thirtyDayHours: 720,
  maxProjectedScore: 100,
  minProjectedScore: 40,
  dailyTrendFactor: 0.35,
} as const;

export const ANOMALY_RULES = {
  suddenDropThreshold: 5,
  suddenRecoveryThreshold: 5,
  repeatedWarningCount: 3,
  oscillationMinCycles: 3,
  oscillationMinDelta: 2,
} as const;

export const FORECAST_STATUS_THRESHOLDS = {
  improving: 2,
  stableBand: 1.5,
  degrading: -2,
  criticalRisk: -5,
} as const;

export function getTrendLabel(direction: TrendDirection): string {
  const labels: Record<TrendDirection, string> = {
    stable: "Stable",
    improving: "Improving",
    declining: "Declining",
    "rapid-decline": "Rapid Decline",
    recovered: "Recovered",
    unknown: "Unknown",
  };
  return labels[direction];
}

export function getTrendArrow(direction: TrendDirection): string {
  const arrows: Record<TrendDirection, string> = {
    stable: "→",
    improving: "↑",
    declining: "↓",
    "rapid-decline": "↓↓",
    recovered: "↗",
    unknown: "—",
  };
  return arrows[direction];
}
