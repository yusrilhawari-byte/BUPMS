import type { Timestamp } from "@/lib/core/types/common";
import type { KnowledgeLifecycleStage, KnowledgeTrend } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";

/** Adaptive template category. */
export type AdaptiveCategory =
  | "PLANT"
  | "RECOMMENDATION"
  | "PREDICTION"
  | "DECISION"
  | "BEHAVIOR"
  | "CONFIDENCE"
  | "WEIGHT"
  | "PRIORITY"
  | "PROFILE";

/** Adaptive profile type. */
export type AdaptiveProfileType =
  | "PLANT"
  | "OPERATOR"
  | "RECOMMENDATION"
  | "DECISION";

/** Behavior pattern type. */
export type BehaviorPatternType =
  | "OPERATOR"
  | "MAINTENANCE"
  | "OPERATIONAL"
  | "FAILURE_RECURRENCE"
  | "BEST_PRACTICE";

/** Priority level. */
export type AdaptivePriorityLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

/** Adaptive profile. */
export type AdaptiveProfile = {
  id: string;
  code: string;
  profileType: AdaptiveProfileType;
  title: string;
  characteristics: string[];
  maturityScore: number;
  learningScore: number;
  metadata?: Record<string, unknown>;
};

/** Adaptive weight for a knowledge layer. */
export type AdaptiveWeight = {
  id: string;
  layer: "KNOWLEDGE" | "RECOMMENDATION" | "PREDICTION" | "DECISION";
  previousWeight: number;
  adaptiveWeight: number;
  adjustmentReason: string;
};

/** Adaptive confidence score. */
export type AdaptiveConfidence = {
  id: string;
  targetType: "KNOWLEDGE" | "RECOMMENDATION" | "PREDICTION" | "DECISION" | "PLANT";
  targetCode: string;
  baseConfidence: number;
  adaptiveConfidence: number;
  factors: string[];
};

/** Adaptive priority assignment. */
export type AdaptivePriority = {
  id: string;
  targetCode: string;
  category: string;
  previousPriority: AdaptivePriorityLevel;
  adaptivePriority: AdaptivePriorityLevel;
  riskScore: number;
  learningInfluence: number;
  reason: string;
};

/** Recommendation learning outcome. */
export type RecommendationLearning = {
  id: string;
  recommendationCode: string;
  previousRank: number;
  adaptiveRank: number;
  previousConfidence: number;
  adaptiveConfidence: number;
  effectivenessScore: number;
  learningDelta: number;
};

/** Prediction learning outcome. */
export type PredictionLearning = {
  id: string;
  predictionCode: string;
  previousConfidence: number;
  adaptiveConfidence: number;
  adaptiveProbability: number;
  reliabilityScore: number;
  accuracyScore: number;
  learningDelta: number;
};

/** Decision learning outcome. */
export type DecisionLearning = {
  id: string;
  decisionCode: string;
  previousConfidence: number;
  adaptiveConfidence: number;
  previousPriority: string;
  adaptivePriority: string;
  strategyAdjustment: string;
  effectivenessScore: number;
};

/** Behavior pattern detection. */
export type BehaviorPattern = {
  id: string;
  code: string;
  patternType: BehaviorPatternType;
  description: string;
  frequency: number;
  confidence: number;
  trend: KnowledgeTrend;
  recommendation: string;
};

/** Plant-specific learning profile. */
export type PlantProfile = {
  id: string;
  code: string;
  plantCharacteristics: string[];
  operationalBehavior: string[];
  historicalSuccessRate: number;
  learningMaturity: number;
  lifecycleStage: KnowledgeLifecycleStage;
  dominantCategories: string[];
};

/** Learning metrics summary. */
export type LearningMetrics = {
  overallLearningScore: number;
  promotionRate: number;
  retirementRate: number;
  confidenceImprovement: number;
  evolutionStability: number;
  adaptiveReadiness: number;
  totalLearningEvents: number;
};

/** Adaptive intelligence report output. */
export type AdaptiveIntelligenceReport = {
  adaptiveProfiles: AdaptiveProfile[];
  adaptiveWeights: AdaptiveWeight[];
  adaptiveConfidence: AdaptiveConfidence[];
  adaptivePriorities: AdaptivePriority[];
  recommendationLearning: RecommendationLearning[];
  predictionLearning: PredictionLearning[];
  decisionLearning: DecisionLearning[];
  behaviorPatterns: BehaviorPattern[];
  plantProfiles: PlantProfile[];
  learningMetrics: LearningMetrics;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Adaptive snapshot for builder. */
export type AdaptiveSnapshot = {
  adaptiveProfiles: AdaptiveProfile[];
  adaptiveWeights: AdaptiveWeight[];
  adaptiveConfidence: AdaptiveConfidence[];
  adaptivePriorities: AdaptivePriority[];
  recommendationLearning: RecommendationLearning[];
  predictionLearning: PredictionLearning[];
  decisionLearning: DecisionLearning[];
  behaviorPatterns: BehaviorPattern[];
  plantProfiles: PlantProfile[];
  learningMetrics: LearningMetrics;
};

/** Adaptive template in registry. */
export type AdaptiveTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: AdaptiveCategory;
  engineeringCategory: string;
  baseWeight: number;
  baseConfidence: number;
  priorityBias: AdaptivePriorityLevel;
  learningRate: number;
  tags: string[];
};
