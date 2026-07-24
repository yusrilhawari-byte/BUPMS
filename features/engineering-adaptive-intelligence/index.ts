// Types
export type {
  AdaptiveCategory,
  AdaptiveProfileType,
  BehaviorPatternType,
  AdaptivePriorityLevel,
  AdaptiveProfile,
  AdaptiveWeight,
  AdaptiveConfidence,
  AdaptivePriority,
  RecommendationLearning,
  PredictionLearning,
  DecisionLearning,
  BehaviorPattern,
  PlantProfile,
  LearningMetrics,
  AdaptiveIntelligenceReport,
  AdaptiveSnapshot,
  AdaptiveTemplate,
} from "@/features/engineering-adaptive-intelligence/types";

// Constants
export {
  DEFAULT_LAYER_WEIGHTS,
  PRIORITY_LEVEL_SCORE,
  LEARNING_RATE_BOUNDS,
  ADAPTIVE_READINESS_THRESHOLDS,
  MAX_ADAPTIVE_SUMMARY_LINES,
  BEHAVIOR_MIN_FREQUENCY,
  PLANT_MATURITY_WEIGHTS,
  CONFIDENCE_ADAPTATION_FACTOR,
  WEIGHT_ADJUSTMENT_CAP,
} from "@/features/engineering-adaptive-intelligence/constants";

// Shared
export {
  validateKnowledgeReinjectionReportInput,
  clamp,
  roundTo,
  normalizeTo100,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-adaptive-intelligence/shared";

// Plant Learning
export {
  learnPlantProfile,
  learnAllPlantProfiles,
  plantLearningEngine,
} from "@/features/engineering-adaptive-intelligence/plant-learning/plant-learning.engine";

// Recommendation Learning
export {
  learnRecommendation,
  learnAllRecommendations,
  recommendationLearningEngine,
} from "@/features/engineering-adaptive-intelligence/recommendation-learning/recommendation-learning.engine";

// Prediction Learning
export {
  learnPrediction,
  learnAllPredictions,
  predictionLearningEngine,
} from "@/features/engineering-adaptive-intelligence/prediction-learning/prediction-learning.engine";

// Decision Learning
export {
  learnDecision,
  learnAllDecisions,
  decisionLearningEngine,
} from "@/features/engineering-adaptive-intelligence/decision-learning/decision-learning.engine";

// Behavior Learning
export {
  detectBehaviorPattern,
  detectAllBehaviorPatterns,
  behaviorLearningEngine,
} from "@/features/engineering-adaptive-intelligence/behavior-learning/behavior-learning.engine";

// Weights
export {
  calculateAdaptiveWeight,
  calculateAllAdaptiveWeights,
  adaptiveWeightEngine,
} from "@/features/engineering-adaptive-intelligence/weights/adaptive-weight.engine";

// Priority
export {
  calculateAdaptivePriority,
  calculateAllAdaptivePriorities,
  adaptivePriorityEngine,
} from "@/features/engineering-adaptive-intelligence/priority/adaptive-priority.engine";

// Confidence
export {
  calculateAdaptiveConfidence,
  calculateAllAdaptiveConfidence,
  adaptiveConfidenceEngine,
} from "@/features/engineering-adaptive-intelligence/confidence/adaptive-confidence.engine";

// Profile
export {
  buildPlantAdaptiveProfile,
  buildOperatorAdaptiveProfile,
  buildRecommendationAdaptiveProfile,
  buildDecisionAdaptiveProfile,
  generateAllProfiles,
  adaptiveProfileBuilder,
} from "@/features/engineering-adaptive-intelligence/profile/adaptive-profile.builder";

// Builders
export {
  buildAdaptiveSnapshot,
  computeLearningMetrics,
  adaptiveBuilder,
} from "@/features/engineering-adaptive-intelligence/builders/adaptive.builder";

export {
  buildAdaptiveIntelligenceReport,
  adaptiveReportBuilder,
} from "@/features/engineering-adaptive-intelligence/builders/adaptive-report.builder";

// Registry
export {
  AdaptiveRegistry,
  adaptiveRegistry,
} from "@/features/engineering-adaptive-intelligence/registry/adaptive-registry";

export { SEED_ADAPTIVE_TEMPLATES } from "@/features/engineering-adaptive-intelligence/registry/seed-adaptive";

// Services
export {
  AdaptiveIntelligenceService,
  adaptiveIntelligenceService,
  buildAdaptiveIntelligenceReportFromReinjection,
} from "@/features/engineering-adaptive-intelligence/services/adaptive-intelligence.service";
