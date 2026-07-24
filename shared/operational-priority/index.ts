/**
 * Operational Priority Engine — public API.
 * Single source of truth for operational prioritization.
 */

export type {
  OperationalStatus,
  OperationalPriorityLevel,
  OperationalPriorityCategory,
  OperationalRiskLevel,
  BusinessPriorityCategory,
  OperationalOwner,
  ActionWindow,
  OperationalQueueItem,
  OwnerAssignment,
  BusinessPrioritySummary,
  OperationalExecutiveSummary,
  OperationalAiMetadata,
  OperationalHistorianMetadata,
  OperationalDigitalTwinMetadata,
  OperationalPlannerMetadata,
  NormalizedOperationalContext,
  OperationalPriorityResult,
  TimelineResult,
  ForecastResult,
  OperationalPriorityInput,
  RankingFactorWeights,
  OperationalMergeGroup,
  OwnerAssignmentRule,
  ActionWindowRule,
} from "./types";

export {
  OPERATIONAL_PRIORITY_CAPABILITIES,
  OPERATIONAL_PRIORITY_MODULE_METADATA,
} from "./metadata";
export type { OperationalPriorityCapabilityMetadata } from "./metadata";

export {
  RANKING_FACTOR_WEIGHTS,
  PRIORITY_LEVEL_ORDER,
  PRIORITY_LEVEL_LABELS,
  OPERATIONAL_MERGE_REGISTRY,
  OWNER_ASSIGNMENT_REGISTRY,
  ACTION_WINDOW_REGISTRY,
  BUSINESS_CATEGORY_KEYWORDS,
  getMergeGroupByKeyword,
  getRankingWeights,
} from "./registry";

export {
  calculatePriorityScore,
  derivePriorityLevel,
  deriveCategoryFromLevel,
  buildWeightTrace,
  scoreBusinessImpact,
  deriveOperationalConfidence,
} from "./priority-score";

export {
  evaluateBusinessPriority,
  buildBusinessPrioritySummary,
  pickHighestBusinessCategory,
} from "./business-priority";

export {
  deriveRiskFromSeverity,
  deriveRiskFromHealth,
  deriveRiskFromSignals,
  deriveOperationalStatus,
  collectRisks,
  buildRiskReason,
} from "./risk-priority";

export { assignOwner, buildOwnerAssignments, getOwnerMatrix } from "./owner";

export {
  assignActionWindow,
  applyActionWindows,
  getActionWindowMatrix,
} from "./action-window";

export {
  collectFromRecommendations,
  collectFromRootCause,
  collectFromCorrelation,
  buildPriorityQueue,
  splitQueueByCategory,
  findTopOpportunity,
  findTopRisk,
  mergeQueueItems,
} from "./queue";

export {
  normalizeOperationalInput,
  mapToMissionControl,
  mapToBoilerWorkspace,
  collectAllBusinessImpacts,
} from "./mapping";

export {
  runOperationalPriority,
  OPERATIONAL_PRIORITY_MODULE_METADATA as PRIORITY_ENGINE_METADATA,
} from "./priority-engine";

export {
  getTopPriority,
  getPriorityQueue,
  getImmediateActions,
  getTodayActions,
  getMaintenanceActions,
  getOwnerAssignments,
  runOperationalPriorityQuery,
} from "./query";
