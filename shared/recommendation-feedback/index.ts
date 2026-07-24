/**
 * Recommendation Feedback Loop — public API.
 * Foundation only — in-memory contracts, no database, no AI.
 */

export type {
  RecommendationLifecycleStatus,
  RecommendationEffectiveness,
  EngineeringFeedbackResult,
  BusinessFeedbackResult,
  FeedbackCapabilityMetadata,
  RecommendationFeedback,
  CreateFeedbackInput,
  UpdateFeedbackInput,
  FeedbackAnalyticsResult,
  MissionControlFeedbackView,
  FeedbackFilter,
} from "./types";

export {
  FULL_FEEDBACK_CAPABILITIES,
  STANDARD_FEEDBACK_CAPABILITIES,
  OBSERVATION_FEEDBACK_CAPABILITIES,
} from "./metadata";

export {
  LIFECYCLE_STATUSES,
  LIFECYCLE_STATUS_LABELS,
  TERMINAL_STATUSES,
  ACTIVE_STATUSES,
  COMPLETED_STATUSES,
  PENDING_STATUSES,
  isLifecycleStatus,
  isTerminalStatus,
  isCompletedStatus,
  isPendingStatus,
  isRejectedStatus,
  isDelayedStatus,
} from "./status";

export {
  EFFECTIVENESS_LEVELS,
  EFFECTIVENESS_LABELS,
  EFFECTIVENESS_SCORE,
  isEffectivenessLevel,
  compareEffectiveness,
  scoreToEffectiveness,
  classifyEffectivenessFromBenefit,
} from "./effectiveness";

export {
  LIFECYCLE_TRANSITIONS,
  canTransition,
  getAllowedTransitions,
  assertTransition,
  isExecutionPhase,
  requiresExecutionDate,
  requiresCompletedBy,
} from "./lifecycle";

export {
  createFeedbackRecord,
  updateFeedbackRecord,
  transitionFeedbackStatus,
  cloneFeedbackRecord,
  resetFeedbackIdCounter,
} from "./feedback";

export {
  getAllFeedback,
  getFeedbackById,
  getFeedbackByRecommendationId,
  filterFeedback,
  registerFeedback,
  updateFeedback,
  clearFeedbackRegistry,
  getFeedbackCount,
} from "./registry";

export {
  calculateCompletionRate,
  calculateAverageExecutionTime,
  calculateRecommendationEffectiveness,
  calculateBusinessBenefit,
  calculateEngineeringBenefit,
  calculateFeedbackAnalytics,
} from "./analytics";

export {
  mapRecommendationToFeedbackInput,
  mapRecommendationToFeedback,
  mapRecommendationsToFeedback,
  mapToMissionControlFeedback,
} from "./mapping";
