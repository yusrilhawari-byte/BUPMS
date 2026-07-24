/**
 * Cross Discipline Recommendation Merger — public API.
 * Foundation only — deterministic rules, no AI.
 */

export type {
  EngineeringRecommendation,
  DisciplineRecommendationBundle,
  RecommendationMergerInput,
  ExecutiveRecommendationList,
  RecommendationDiscipline,
  RecommendationSeverity,
  RecommendationAiMetadata,
  RecommendationHistorianMetadata,
} from "./recommendation";

export {
  RECOMMENDATION_PRIORITY_LEVELS,
  RECOMMENDATION_PRIORITY_LABELS,
  RECOMMENDATION_PRIORITY_ORDER,
  mapDisciplinePriorityToCategory,
  comparePriority,
  isImmediatePriority,
  isMaintenancePriority,
} from "./priority";
export type { RecommendationExecutionCategory } from "./priority";

export {
  severityFromBusinessImpact,
  formatCostSaving,
  formatEnergySaving,
  formatProductionImpact,
  deriveDowntimeRisk,
  attachBusinessImpactFields,
} from "./impact";

export {
  buildPriorityScoreFactors,
  calculateRankingScore,
  severityFromRankingScore,
  deriveSafetyRisk,
  deriveProductionRisk,
  deriveAvailabilityRisk,
  deriveEquipmentHealthRisk,
} from "./engineering-order";
export type { PriorityScoreFactors } from "./engineering-order";

export {
  RECOMMENDATION_MERGE_REGISTRY,
  getMergeGroupById,
  findMergeGroupForAction,
} from "./registry";
export type { RecommendationMergeGroup } from "./registry";

export {
  deduplicateRecommendations,
  extractTitle,
  extractDescription,
} from "./deduplicator";

export {
  mapDisciplineBundleToRecommendations,
  mapDisciplineBundlesToRecommendations,
  resetRecommendationIdCounter,
} from "./mapping";

export {
  mergeDisciplineRecommendations,
  mapToMissionControlActions,
} from "./merger";
