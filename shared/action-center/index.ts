/**
 * Action Center Engine — public API.
 * Unified operational execution layer.
 */

export type {
  ActionCenterStatus,
  ActionType,
  ExecutionWindow,
  ActionSource,
  ActionCenterItem,
  ActionOwnerAssignment,
  ActionExecutionWindow,
  ActionBusinessSummary,
  ActionTimelineEntry,
  ActionAiMetadata,
  ActionHistorianMetadata,
  ActionPlannerMetadata,
  ActionDigitalTwinMetadata,
  NormalizedActionContext,
  ActionCenterResult,
  TimelineResult,
  ForecastResult,
  RecommendationBundle,
  ActionCenterInput,
  ActionMergeGroup,
  ActionOwnerRule,
  ActionWindowRule,
  ActionRankingWeights,
  ActionTypeMappingRule,
} from "./types";

export {
  ACTION_CENTER_CAPABILITIES,
  ACTION_CENTER_MODULE_METADATA,
} from "./metadata";
export type { ActionCenterCapabilityMetadata } from "./metadata";

export {
  ACTION_RANKING_WEIGHTS,
  PRIORITY_SCORE_MAP,
  ACTION_MERGE_REGISTRY,
  ACTION_OWNER_REGISTRY,
  EXECUTION_WINDOW_REGISTRY,
  ACTION_TYPE_MAPPING_REGISTRY,
  STATUS_RULES,
  SCHEDULE_TEMPLATES,
  TOP_ACTION_LIMIT,
  QUEUE_LIMIT,
  getMergeGroupByKeyword,
  mapActionType,
  resolveExecutionWindow,
  assignActionOwner,
  resolveOverallStatus,
  getRankingWeights,
  getScheduleTemplate,
} from "./registry";

export {
  collectFromPriority,
  collectFromOpportunity,
  collectFromRiskRadar,
  collectFromSituation,
  collectFromExecutive,
  collectFromRecommendations,
  collectFromSignals,
  collectAllActions,
} from "./collector";

export { deduplicateActions } from "./deduplicator";

export {
  calculateRankScore,
  rankActions,
  splitActionQueues,
} from "./ranking";

export {
  applyOwners,
  buildOwnerAssignments,
  buildOwnerQueue,
} from "./owner";

export { applyScheduleNotes, getScheduleForType } from "./schedule";

export {
  applyExecutionWindows,
  buildExecutionWindows,
  buildActionTimeline,
} from "./window";

export {
  normalizeActionInput,
  mapToMissionControl,
  mapToBoilerWorkspace,
  mapToCmms,
  mapToFleetActionOverview,
} from "./mapping";

export {
  runActionCenter,
  ACTION_CENTER_MODULE_METADATA as ACTION_CENTER_ENGINE_METADATA,
} from "./engine";

export {
  runActionCenterQuery,
  getTopActions,
  getTodayActions,
  getMonitoringActions,
  getOwnerQueue,
  getActionTimeline,
} from "./query";
