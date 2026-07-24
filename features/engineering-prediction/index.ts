// Types
export type {
  PredictionRiskLevel,
  PredictionTrend,
  PredictionModel,
  PredictionCategory,
  EngineeringPrediction,
  PredictionReport,
  PredictionTemplate,
  PredictionRankingInput,
} from "@/features/engineering-prediction/types";

// Constants
export {
  PREDICTION_RANK_WEIGHTS,
  RISK_LEVEL_SCORE,
  DIFFICULTY_DEGRADATION_FACTOR,
  TREND_SLOPE_THRESHOLDS,
  DEFAULT_SIGNAL_SERIES_LENGTH,
  MAX_PREDICTION_SUMMARY_LINES,
} from "@/features/engineering-prediction/constants";

// Shared
export {
  validateKnowledgeReportInput,
  clamp,
  normalizeTo100,
} from "@/features/engineering-prediction/shared";

// Trend
export {
  computeMovingAverage,
  computeRollingAverage,
  computeSlope,
  detectThresholdCrossing,
  estimatePeriodsToThreshold,
  computeTrendFromSlope,
  computeStdDev,
  trendEngine,
} from "@/features/engineering-prediction/trend/trend.engine";

// Estimators
export {
  deriveSignalSeries,
  estimateConfidence,
  estimateProbability,
  confidenceEstimator,
} from "@/features/engineering-prediction/estimators/confidence.estimator";

export {
  estimateImpactLoss,
  estimateSavingIfPrevented,
  formatEstimatedImpact,
  estimateOccurrence,
  computeImpactScore,
  impactEstimator,
} from "@/features/engineering-prediction/estimators/impact.estimator";

export {
  estimateRiskLevel,
  computeUrgencyFactor,
  scoreToRiskLevel,
  riskEstimator,
} from "@/features/engineering-prediction/estimators/risk.estimator";

export {
  applyDegradationModel,
  getModelLabel,
  degradationEstimator,
} from "@/features/engineering-prediction/estimators/degradation.estimator";

// Risk
export {
  aggregateRiskLevels,
  computePortfolioRiskScore,
  classifyPortfolioRisk,
  riskEngine,
} from "@/features/engineering-prediction/risk/risk.engine";

// Ranking
export {
  computePredictionRankScore,
  rankPredictions,
  countByRiskLevel,
  predictionRankingEngine,
} from "@/features/engineering-prediction/ranking/prediction-ranking.engine";

// Builders
export {
  buildPredictionFromKnowledge,
  buildPredictionsFromKnowledge,
  predictionBuilder,
} from "@/features/engineering-prediction/builders/prediction.builder";

export {
  buildPredictionReport,
  predictionReportBuilder,
} from "@/features/engineering-prediction/builders/prediction-report.builder";

// Registry
export {
  PredictionRegistry,
  predictionRegistry,
} from "@/features/engineering-prediction/registry/prediction-registry";

export { SEED_PREDICTION_TEMPLATES } from "@/features/engineering-prediction/registry/seed-predictions";

// Services
export {
  PredictionService,
  predictionService,
  buildPredictionReportFromKnowledge,
} from "@/features/engineering-prediction/services/prediction.service";
