import type { Timestamp } from "@/lib/core/types/common";
import type { MaturityLevel } from "@/features/engineering-feedback/types/feedback.types";

/** Reinjection template category. */
export type ReinjectionCategory =
  | "PROMOTION"
  | "RETIREMENT"
  | "CONFIDENCE"
  | "RECOMMENDATION"
  | "PREDICTION"
  | "DECISION"
  | "VERSIONING"
  | "EVOLUTION";

/** Reinjection action type. */
export type ReinjectionActionType =
  | "PROMOTE"
  | "RETIRE"
  | "CALIBRATE"
  | "VERSION"
  | "EVOLVE";

/** Knowledge lifecycle stage. */
export type KnowledgeLifecycleStage =
  | "EMERGING"
  | "ACTIVE"
  | "MATURE"
  | "DECLINING"
  | "RETIRED";

/** Knowledge trend direction. */
export type KnowledgeTrend = "IMPROVING" | "STABLE" | "DECLINING";

/** Promoted knowledge record. */
export type PromotedKnowledge = {
  id: string;
  code: string;
  title: string;
  engineeringCategory: string;
  previousConfidence: number;
  newConfidence: number;
  promotionReason: string;
  sourceLessonCode?: string;
  rankScore?: number;
};

/** Retired knowledge record. */
export type RetiredKnowledge = {
  id: string;
  code: string;
  title: string;
  engineeringCategory: string;
  retirementReason: string;
  failureRate: number;
  lastUsedAt: string;
  replacementSuggestion?: string;
};

/** Confidence update for any knowledge layer. */
export type ConfidenceUpdate = {
  id: string;
  targetType: "KNOWLEDGE" | "RECOMMENDATION" | "PREDICTION" | "DECISION";
  targetCode: string;
  previousConfidence: number;
  newConfidence: number;
  adjustment: number;
  reason: string;
};

/** Recommendation calibration update. */
export type RecommendationUpdate = {
  id: string;
  recommendationCode: string;
  previousRank: number;
  newRank: number;
  previousConfidence: number;
  newConfidence: number;
  effectivenessScore: number;
  reason: string;
};

/** Prediction calibration update. */
export type PredictionUpdate = {
  id: string;
  predictionCode: string;
  previousConfidence: number;
  newConfidence: number;
  accuracyScore: number;
  reliabilityScore: number;
  reason: string;
};

/** Decision calibration update. */
export type DecisionUpdate = {
  id: string;
  decisionCode: string;
  previousConfidence: number;
  newConfidence: number;
  previousPriority: string;
  newPriority: string;
  strategyAdjustment: string;
  reason: string;
};

/** Knowledge version record. */
export type KnowledgeVersion = {
  id: string;
  knowledgeCode: string;
  previousVersion: string;
  currentVersion: string;
  revisionReason: string;
  revisedAt: string;
  revisedBy: string;
};

/** Knowledge evolution history entry. */
export type EvolutionHistoryEntry = {
  id: string;
  knowledgeCode: string;
  stage: KnowledgeLifecycleStage;
  trend: KnowledgeTrend;
  stabilityScore: number;
  maturityScore: number;
  timestamp: string;
};

/** Reinjection action log entry. */
export type ReinjectionAction = {
  id: string;
  actionType: ReinjectionActionType;
  templateCode: string;
  targetCode: string;
  description: string;
  timestamp: string;
  success: boolean;
};

/** Knowledge reinjection report output. */
export type KnowledgeReinjectionReport = {
  promotedKnowledge: PromotedKnowledge[];
  retiredKnowledge: RetiredKnowledge[];
  confidenceUpdates: ConfidenceUpdate[];
  recommendationUpdates: RecommendationUpdate[];
  predictionUpdates: PredictionUpdate[];
  decisionUpdates: DecisionUpdate[];
  knowledgeVersions: KnowledgeVersion[];
  evolutionHistory: EvolutionHistoryEntry[];
  reinjectionActions: ReinjectionAction[];
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Reinjection snapshot for builder. */
export type ReinjectionSnapshot = {
  promotedKnowledge: PromotedKnowledge[];
  retiredKnowledge: RetiredKnowledge[];
  confidenceUpdates: ConfidenceUpdate[];
  recommendationUpdates: RecommendationUpdate[];
  predictionUpdates: PredictionUpdate[];
  decisionUpdates: DecisionUpdate[];
  knowledgeVersions: KnowledgeVersion[];
  evolutionHistory: EvolutionHistoryEntry[];
  reinjectionActions: ReinjectionAction[];
};

/** Reinjection template in registry. */
export type ReinjectionTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: ReinjectionCategory;
  engineeringCategory: string;
  targetLayer: "KNOWLEDGE" | "RECOMMENDATION" | "PREDICTION" | "DECISION";
  triggerConditions: string[];
  confidenceThreshold: number;
  promotionBoost: number;
  retirementThreshold: number;
  tags: string[];
};
