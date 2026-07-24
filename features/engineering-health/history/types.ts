/**
 * Health History & Forecast foundation types.
 * Permanent contract for Historian, AI, and Predictive Maintenance.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";
import type {
  BoilerHealthStatus,
  ConfidenceLevel,
  DisciplineScoreEntry,
  HealthGrade,
} from "@/features/engineering-health/boiler-health/types";

export type TimelineRange =
  | "current"
  | "24-hours"
  | "7-days"
  | "30-days"
  | "90-days"
  | "custom";

export type TrendDirection =
  | "stable"
  | "improving"
  | "declining"
  | "rapid-decline"
  | "recovered"
  | "unknown";

export type ForecastStatus =
  | "improving"
  | "stable"
  | "degrading"
  | "critical-risk";

export type AnomalyType =
  | "sudden-health-drop"
  | "sudden-recovery"
  | "repeated-warning"
  | "oscillation"
  | "unknown";

export type HealthHistoryEntry = {
  timestamp: string;
  healthScore: number;
  healthGrade: HealthGrade;
  healthStatus: BoilerHealthStatus;
  topFinding: string;
  topAction: string;
  disciplineScores: DisciplineScoreEntry[];
  confidence: number;
  businessImpactSummary: BusinessImpactEstimate;
};

export type TimelinePoint = {
  timestamp: string;
  label: string;
  healthScore: number;
  healthStatus: BoilerHealthStatus;
};

export type HealthTimeline = {
  range: TimelineRange;
  startTimestamp: string;
  endTimestamp: string;
  entries: HealthHistoryEntry[];
  points: TimelinePoint[];
};

export type TrendAnalysis = {
  direction: TrendDirection;
  delta: number;
  deltaPercent: number;
  interpretation: string;
  periodLabel: string;
};

export type ForecastHorizon = "tomorrow" | "7-days" | "30-days";

export type ForecastPoint = {
  horizon: ForecastHorizon;
  projectedScore: number;
  projectedGrade: HealthGrade;
  projectedStatus: BoilerHealthStatus;
  forecastStatus: ForecastStatus;
  confidence: number;
};

export type HealthForecast = {
  engine: string;
  direction: TrendDirection;
  forecastStatus: ForecastStatus;
  confidence: number;
  points: ForecastPoint[];
  interpretation: string;
};

export type HealthAnomaly = {
  type: AnomalyType;
  detectedAt: string;
  severity: "low" | "medium" | "high";
  description: string;
  scoreBefore?: number;
  scoreAfter?: number;
};

export type TimelineSummary = {
  headline: string;
  trendLabel: string;
  forecastLabel: string;
  anomalyCount: number;
};

export type BoilerHealthTimelineResult = {
  equipmentId: string;
  boilerName: string;
  generatedAt: string;
  timeline: HealthTimeline;
  trend: TrendAnalysis;
  forecast: HealthForecast;
  anomalies: HealthAnomaly[];
  summary: TimelineSummary;
  confidence: ConfidenceLevel;
  confidenceScore: number;
};

export type TimelineEvidenceExtension = {
  historicalTrend: string;
  forecast: string;
  trendInterpretation: string;
};

export type BoilerHealthTimelineInput = {
  range?: TimelineRange;
  customStart?: string;
  customEnd?: string;
};

/** Forecast engine interface — AI implementations replace forecast.ts without changing consumers. */
export interface ForecastEngine {
  readonly engineId: string;
  forecast(
    history: HealthHistoryEntry[],
    currentScore: number
  ): HealthForecast;
}
