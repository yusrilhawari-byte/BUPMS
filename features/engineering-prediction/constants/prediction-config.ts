import type { PredictionRiskLevel } from "@/features/engineering-prediction/types/prediction.types";

/** Ranking weights: Probability × Impact × Confidence × Urgency. */
export const PREDICTION_RANK_WEIGHTS = {
  probability: 0.3,
  impact: 0.3,
  confidence: 0.2,
  urgency: 0.2,
} as const;

/** Risk level numeric scores for ranking urgency factor. */
export const RISK_LEVEL_SCORE: Record<PredictionRiskLevel, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Difficulty to degradation factor mapping. */
export const DIFFICULTY_DEGRADATION_FACTOR: Record<string, number> = {
  low: 0.8,
  medium: 1.0,
  high: 1.3,
};

/** Trend detection slope thresholds. */
export const TREND_SLOPE_THRESHOLDS = {
  increasing: 0.02,
  decreasing: -0.02,
  volatile: 0.08,
} as const;

/** Default signal series length (months) for trend models. */
export const DEFAULT_SIGNAL_SERIES_LENGTH = 6;

/** Maximum summary lines in PredictionReport. */
export const MAX_PREDICTION_SUMMARY_LINES = 5;

/** Probability bounds. */
export const PROBABILITY_MIN = 0;
export const PROBABILITY_MAX = 100;
