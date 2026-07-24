// Types
export type {
  OptimizationCategory,
  OptimizationStrategyType,
  OptimizationPriorityLevel,
  OptimizationTemplate,
  OptimizedRecommendation,
  OptimizedPrediction,
  OptimizedDecision,
  OptimizedPriority,
  OptimizedWeight,
  OptimizedConfidence,
  ResourceOptimization,
  RiskOptimization,
  OptimizationStrategy,
  OptimizationMetrics,
  OptimizationSnapshot,
  EngineeringOptimizationReport,
} from "@/features/engineering-ai-optimization/types";

// Constants
export {
  DEFAULT_LAYER_WEIGHTS,
  PRIORITY_LEVEL_SCORE,
  OPTIMIZATION_FACTOR_BOUNDS,
  OPTIMIZATION_READINESS_THRESHOLDS,
  MAX_OPTIMIZATION_SUMMARY_LINES,
  WEIGHT_OPTIMIZATION_CAP,
  CONFIDENCE_OPTIMIZATION_FACTOR,
  RESOURCE_ALLOCATION_BOUNDS,
  ENTERPRISE_SCORE_WEIGHTS,
  STRATEGY_IMPACT_MULTIPLIERS,
} from "@/features/engineering-ai-optimization/constants";

// Shared
export {
  validateAdaptiveIntelligenceReportInput,
  clamp,
  roundTo,
  normalizeTo100,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-ai-optimization/shared";

// Recommendation Optimizer
export {
  optimizeRecommendation,
  optimizeAllRecommendations,
  recommendationOptimizer,
} from "@/features/engineering-ai-optimization/recommendation/recommendation-optimizer.engine";

// Prediction Optimizer
export {
  optimizePrediction,
  optimizeAllPredictions,
  predictionOptimizer,
} from "@/features/engineering-ai-optimization/prediction/prediction-optimizer.engine";

// Decision Optimizer
export {
  optimizeDecision,
  optimizeAllDecisions,
  decisionOptimizer,
} from "@/features/engineering-ai-optimization/decision/decision-optimizer.engine";

// Priority Optimizer
export {
  optimizePriority,
  optimizeAllPriorities,
  priorityOptimizer,
} from "@/features/engineering-ai-optimization/priority/priority-optimizer.engine";

// Weight Optimizer
export {
  optimizeWeight,
  optimizeAllWeights,
  weightOptimizer,
} from "@/features/engineering-ai-optimization/weights/weight-optimizer.engine";

// Confidence Optimizer
export {
  optimizeConfidence,
  optimizeAllConfidence,
  confidenceOptimizer,
} from "@/features/engineering-ai-optimization/confidence/confidence-optimizer.engine";

// Resource Optimizer
export {
  optimizeResource,
  optimizeAllResources,
  resourceOptimizer,
} from "@/features/engineering-ai-optimization/resource/resource-optimizer.engine";

// Risk Optimizer
export {
  optimizeRisk,
  optimizeAllRisks,
  riskOptimizer,
} from "@/features/engineering-ai-optimization/risk/risk-optimizer.engine";

// Strategy Builder
export {
  buildOptimizationStrategy,
  generateAllStrategies,
  optimizationStrategyBuilder,
} from "@/features/engineering-ai-optimization/strategy/optimization-strategy.builder";

// Builders
export {
  buildOptimizationSnapshot,
  computeOptimizationMetrics,
  calculateEnterpriseOptimizationScore,
  optimizationBuilder,
} from "@/features/engineering-ai-optimization/builders/optimization.builder";

export {
  buildOptimizationReport,
  optimizationReportBuilder,
} from "@/features/engineering-ai-optimization/builders/optimization-report.builder";

// Registry
export {
  OptimizationRegistry,
  optimizationRegistry,
} from "@/features/engineering-ai-optimization/registry/optimization-registry";

export { SEED_OPTIMIZATION_TEMPLATES } from "@/features/engineering-ai-optimization/registry/seed-optimization";

// Services
export {
  EngineeringOptimizationService,
  engineeringOptimizationService,
  buildOptimizationReportFromAdaptive,
} from "@/features/engineering-ai-optimization/services/engineering-optimization.service";
