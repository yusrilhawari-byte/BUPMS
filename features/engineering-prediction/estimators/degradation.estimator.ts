import type { EngineeringKnowledge } from "@/features/engineering-knowledge/types/knowledge.types";
import type {
  PredictionModel,
  PredictionTemplate,
  PredictionTrend,
} from "@/features/engineering-prediction/types/prediction.types";
import { deriveSignalSeries } from "@/features/engineering-prediction/estimators/confidence.estimator";
import {
  computeMovingAverage,
  computeRollingAverage,
  computeSlope,
  computeTrendFromSlope,
  detectThresholdCrossing,
  estimatePeriodsToThreshold,
} from "@/features/engineering-prediction/trend/trend.engine";

export type DegradationResult = {
  slope: number;
  trend: PredictionTrend;
  currentSignal: number;
  movingAverage: number;
  thresholdCrossing: boolean;
  periodsToThreshold: number | null;
};

/** Applies the template's deterministic model to knowledge signals. */
export function applyDegradationModel(
  knowledge: EngineeringKnowledge,
  template: PredictionTemplate
): DegradationResult {
  const series = deriveSignalSeries(knowledge, template);
  const slope = computeSlope(series);
  const movingAverage = computeMovingAverage(series, 3);
  const rolling = computeRollingAverage(series, 3);
  const currentSignal = series[series.length - 1];
  const trend = computeTrendFromSlope(slope, rolling);

  const threshold = template.thresholdValue ?? 0.8;
  const thresholdCrossing = detectThresholdCrossing(currentSignal, threshold, slope);
  const periodsToThreshold = estimatePeriodsToThreshold(currentSignal, threshold, slope);

  return {
    slope,
    trend,
    currentSignal,
    movingAverage,
    thresholdCrossing,
    periodsToThreshold,
  };
}

/** Returns model-specific diagnostic label. */
export function getModelLabel(model: PredictionModel): string {
  const labels: Record<PredictionModel, string> = {
    MOVING_AVERAGE: "Moving Average Trend",
    ROLLING_AVERAGE: "Rolling Average Trend",
    SLOPE: "Linear Slope Regression",
    THRESHOLD_CROSSING: "Threshold Crossing Detection",
    DEGRADATION_RATE: "Degradation Rate Projection",
  };
  return labels[model];
}

export const degradationEstimator = {
  apply: applyDegradationModel,
  label: getModelLabel,
};
