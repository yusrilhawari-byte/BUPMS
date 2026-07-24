import type { Timestamp } from "@/lib/core/types/common";
import type { AdaptivePriorityLevel } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";

/** Optimization template category. */
export type OptimizationCategory =
  | "RECOMMENDATION"
  | "PREDICTION"
  | "DECISION"
  | "PRIORITY"
  | "WEIGHT"
  | "CONFIDENCE"
  | "RESOURCE"
  | "RISK"
  | "STRATEGY";

/** Enterprise optimization strategy type. */
export type OptimizationStrategyType =
  | "FUEL"
  | "RELIABILITY"
  | "AVAILABILITY"
  | "MAINTENANCE"
  | "SAFETY"
  | "PRODUCTION";

/** Optimization priority level. */
export type OptimizationPriorityLevel = AdaptivePriorityLevel;

/** Optimization template in registry. */
export type OptimizationTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: OptimizationCategory;
  engineeringCategory: string;
  baseScore: number;
  optimizationFactor: number;
  priorityBias: OptimizationPriorityLevel;
  tags: string[];
};

/** Optimized recommendation outcome. */
export type OptimizedRecommendation = {
  id: string;
  recommendationCode: string;
  previousRank: number;
  optimizedRank: number;
  previousConfidence: number;
  optimizedConfidence: number;
  effectivenessScore: number;
  optimizationDelta: number;
  optimizationReason: string;
};

/** Optimized prediction outcome. */
export type OptimizedPrediction = {
  id: string;
  predictionCode: string;
  previousConfidence: number;
  optimizedConfidence: number;
  optimizedProbability: number;
  reliabilityScore: number;
  accuracyScore: number;
  optimizationDelta: number;
  optimizationReason: string;
};

/** Optimized decision outcome. */
export type OptimizedDecision = {
  id: string;
  decisionCode: string;
  previousConfidence: number;
  optimizedConfidence: number;
  previousPriority: string;
  optimizedPriority: string;
  strategyAdjustment: string;
  effectivenessScore: number;
  optimizationReason: string;
};

/** Optimized priority assignment. */
export type OptimizedPriority = {
  id: string;
  targetCode: string;
  category: string;
  previousPriority: OptimizationPriorityLevel;
  optimizedPriority: OptimizationPriorityLevel;
  riskScore: number;
  learningInfluence: number;
  optimizationReason: string;
};

/** Optimized weight for a knowledge layer. */
export type OptimizedWeight = {
  id: string;
  layer: "KNOWLEDGE" | "RECOMMENDATION" | "PREDICTION" | "DECISION";
  previousWeight: number;
  optimizedWeight: number;
  optimizationReason: string;
};

/** Optimized confidence score. */
export type OptimizedConfidence = {
  id: string;
  targetType: "KNOWLEDGE" | "RECOMMENDATION" | "PREDICTION" | "DECISION" | "PLANT";
  targetCode: string;
  baseConfidence: number;
  optimizedConfidence: number;
  factors: string[];
};

/** Resource optimization allocation. */
export type ResourceOptimization = {
  id: string;
  resourceType: "OPERATORS" | "MAINTENANCE" | "SHUTDOWN" | "ENGINEERING";
  currentAllocation: number;
  optimizedAllocation: number;
  utilizationScore: number;
  optimizationReason: string;
};

/** Risk optimization outcome. */
export type RiskOptimization = {
  id: string;
  riskCategory: "ACCEPTANCE" | "MAINTENANCE_TIMING" | "OPERATIONAL" | "FAILURE_PREVENTION";
  previousRiskScore: number;
  optimizedRiskScore: number;
  mitigationStrategy: string;
  optimizationReason: string;
};

/** Enterprise optimization strategy. */
export type OptimizationStrategy = {
  id: string;
  code: string;
  strategyType: OptimizationStrategyType;
  title: string;
  description: string;
  priority: OptimizationPriorityLevel;
  expectedImpact: number;
  confidence: number;
  actions: string[];
};

/** Optimization metrics summary. */
export type OptimizationMetrics = {
  overallOptimizationScore: number;
  recommendationOptimizationRate: number;
  predictionOptimizationRate: number;
  decisionOptimizationRate: number;
  weightOptimizationRate: number;
  confidenceOptimizationRate: number;
  resourceEfficiencyGain: number;
  riskReductionRate: number;
  totalOptimizationsApplied: number;
};

/** Optimization snapshot for builder. */
export type OptimizationSnapshot = {
  optimizationStrategies: OptimizationStrategy[];
  optimizedRecommendations: OptimizedRecommendation[];
  optimizedPredictions: OptimizedPrediction[];
  optimizedDecisions: OptimizedDecision[];
  optimizedPriorities: OptimizedPriority[];
  optimizedWeights: OptimizedWeight[];
  optimizedConfidence: OptimizedConfidence[];
  resourceOptimization: ResourceOptimization[];
  riskOptimization: RiskOptimization[];
  optimizationMetrics: OptimizationMetrics;
  enterpriseOptimizationScore: number;
};

/** Engineering optimization report output. */
export type EngineeringOptimizationReport = {
  optimizationStrategies: OptimizationStrategy[];
  optimizedRecommendations: OptimizedRecommendation[];
  optimizedPredictions: OptimizedPrediction[];
  optimizedDecisions: OptimizedDecision[];
  optimizedPriorities: OptimizedPriority[];
  optimizedWeights: OptimizedWeight[];
  optimizedConfidence: OptimizedConfidence[];
  resourceOptimization: ResourceOptimization[];
  riskOptimization: RiskOptimization[];
  enterpriseOptimizationScore: number;
  optimizationMetrics: OptimizationMetrics;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};
