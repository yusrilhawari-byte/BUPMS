import type { Timestamp } from "@/lib/core/types/common";

/** Prediction risk level. */
export type PredictionRiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

/** Prediction trend direction. */
export type PredictionTrend = "INCREASING" | "STABLE" | "DECREASING" | "VOLATILE";

/** Deterministic prediction model type. */
export type PredictionModel =
  | "MOVING_AVERAGE"
  | "ROLLING_AVERAGE"
  | "SLOPE"
  | "THRESHOLD_CROSSING"
  | "DEGRADATION_RATE";

/** Prediction category aligned with knowledge domains. */
export type PredictionCategory =
  | "combustion"
  | "boiler"
  | "heat-transfer"
  | "water"
  | "energy"
  | "steam"
  | "maintenance"
  | "operations"
  | "safety";

/** Engineering prediction output. */
export type EngineeringPrediction = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: PredictionCategory;
  confidence: number;
  predictionWindow: string;
  estimatedOccurrence: string;
  estimatedImpact: string;
  estimatedLoss: number;
  estimatedSavingIfPrevented: number;
  riskLevel: PredictionRiskLevel;
  probability: number;
  trend: PredictionTrend;
  drivers: string[];
  assumptions: string[];
  recommendedMonitoring: string[];
  knowledgeReference: string;
  recommendationReference: string;
  rankScore?: number;
  metadata?: Record<string, unknown>;
};

/** Prediction report output. */
export type PredictionReport = {
  totalPredictions: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  estimatedAnnualLoss: number;
  summary: string[];
  predictions: EngineeringPrediction[];
  generatedAt: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Prediction template in registry. */
export type PredictionTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: PredictionCategory;
  knowledgeCodes: string[];
  model: PredictionModel;
  baseProbability: number;
  baseConfidence: number;
  predictionWindow: string;
  degradationRatePerMonth: number;
  thresholdValue?: number;
  baseImpactLoss: number;
  baseSavingIfPrevented: number;
  defaultRiskLevel: PredictionRiskLevel;
  drivers: string[];
  assumptions: string[];
  recommendedMonitoring: string[];
  urgencyWeight: number;
  relatedRules: string[];
  relatedAssets: string[];
  tags: string[];
};

/** Ranking input for prediction scoring. */
export type PredictionRankingInput = {
  probability: number;
  impact: number;
  confidence: number;
  urgency: number;
};
