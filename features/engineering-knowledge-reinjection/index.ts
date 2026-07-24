// Types
export type {
  ReinjectionCategory,
  ReinjectionActionType,
  KnowledgeLifecycleStage,
  KnowledgeTrend,
  PromotedKnowledge,
  RetiredKnowledge,
  ConfidenceUpdate,
  RecommendationUpdate,
  PredictionUpdate,
  DecisionUpdate,
  KnowledgeVersion,
  EvolutionHistoryEntry,
  ReinjectionAction,
  KnowledgeReinjectionReport,
  ReinjectionSnapshot,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types";

// Constants
export {
  DEFAULT_PROMOTION_BOOST,
  RETIREMENT_FAILURE_THRESHOLD,
  CONFIDENCE_BOUNDS,
  KNOWLEDGE_RANK_WEIGHTS,
  EVOLUTION_THRESHOLDS,
  VERSION_PREFIX,
  MAX_REINJECTION_SUMMARY_LINES,
  MIN_LESSONS_FOR_PROMOTION,
  LEARNING_SCORE_PROMOTION_THRESHOLD,
  SOP_RETIREMENT_PRIORITY,
} from "@/features/engineering-knowledge-reinjection/constants";

// Shared
export {
  validateFeedbackReportInput,
  clamp,
  roundTo,
  incrementVersion,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-knowledge-reinjection/shared";

// Promotion
export {
  promoteKnowledge,
  promoteAllKnowledge,
  rankPromotedKnowledge,
  knowledgePromotionEngine,
} from "@/features/engineering-knowledge-reinjection/promotion/knowledge-promotion.engine";

// Retirement
export {
  retireKnowledge,
  retireAllKnowledge,
  knowledgeRetirementEngine,
} from "@/features/engineering-knowledge-reinjection/retirement/knowledge-retirement.engine";

// Confidence
export {
  calibrateConfidence,
  calibrateAllConfidence,
  confidenceCalibrationEngine,
} from "@/features/engineering-knowledge-reinjection/confidence/confidence-calibration.engine";

// Recommendation
export {
  calibrateRecommendation,
  calibrateAllRecommendations,
  recommendationCalibrationEngine,
} from "@/features/engineering-knowledge-reinjection/recommendation/recommendation-calibration.engine";

// Prediction
export {
  calibratePrediction,
  calibrateAllPredictions,
  predictionCalibrationEngine,
} from "@/features/engineering-knowledge-reinjection/prediction/prediction-calibration.engine";

// Decision
export {
  calibrateDecision,
  calibrateAllDecisions,
  decisionCalibrationEngine,
} from "@/features/engineering-knowledge-reinjection/decision/decision-calibration.engine";

// Versioning
export {
  createKnowledgeVersion,
  createAllKnowledgeVersions,
  knowledgeVersionEngine,
} from "@/features/engineering-knowledge-reinjection/versioning/knowledge-version.engine";

// Evolution
export {
  trackEvolution,
  trackAllEvolution,
  knowledgeEvolutionEngine,
} from "@/features/engineering-knowledge-reinjection/evolution/knowledge-evolution.engine";

// Builders
export {
  buildReinjectionSnapshot,
  reinjectionBuilder,
} from "@/features/engineering-knowledge-reinjection/builders/reinjection.builder";

export {
  buildKnowledgeReinjectionReport,
  reinjectionReportBuilder,
} from "@/features/engineering-knowledge-reinjection/builders/reinjection-report.builder";

// Registry
export {
  ReinjectionRegistry,
  reinjectionRegistry,
} from "@/features/engineering-knowledge-reinjection/registry/reinjection-registry";

export { SEED_REINJECTION_TEMPLATES } from "@/features/engineering-knowledge-reinjection/registry/seed-reinjection";

// Services
export {
  KnowledgeReinjectionService,
  knowledgeReinjectionService,
  buildKnowledgeReinjectionReportFromFeedback,
} from "@/features/engineering-knowledge-reinjection/services/knowledge-reinjection.service";
