/**
 * Engineering Opportunity Engine — public API.
 * Single source of truth for engineering opportunity detection.
 */

export type {
  OpportunityStatus,
  OpportunityCategory,
  OpportunityOwner,
  ExecutionWindow,
  BusinessValueCategory,
  OpportunityItem,
  OwnerAssignment,
  EstimatedBusinessValue,
  OpportunityExecutiveSummary,
  OpportunityAiMetadata,
  OpportunityHistorianMetadata,
  OpportunityDigitalTwinMetadata,
  OpportunityPlannerMetadata,
  NormalizedOpportunityContext,
  EngineeringOpportunityResult,
  TimelineResult,
  ForecastResult,
  EngineeringOpportunityInput,
  OpportunityScoreWeights,
  OpportunityMergeGroup,
  OpportunityOwnerRule,
  ExecutionWindowRule,
  OpportunityRegistryEntry,
} from "./types";

export {
  ENGINEERING_OPPORTUNITY_CAPABILITIES,
  ENGINEERING_OPPORTUNITY_MODULE_METADATA,
} from "./metadata";
export type { OpportunityCapabilityMetadata } from "./metadata";

export {
  OPPORTUNITY_SCORE_WEIGHTS,
  CATEGORY_LABELS,
  OPPORTUNITY_MERGE_REGISTRY,
  OPPORTUNITY_PATTERN_REGISTRY,
  OPPORTUNITY_OWNER_REGISTRY,
  EXECUTION_WINDOW_REGISTRY,
  getMergeGroupByKeyword,
  getOpportunityPatterns,
  getScoreWeights,
} from "./registry";

export {
  calculateOpportunityScore,
  deriveOpportunityStatus,
  scoreBusinessValue,
  scorePotentialSaving,
  scorePayback,
  buildWeightTrace,
  deriveOpportunityConfidence,
} from "./opportunity-score";

export {
  classifyOpportunity,
  getCategoryLabel,
  splitOpportunityQueue,
  isOpportunityCandidate,
} from "./opportunity-category";

export {
  detectBusinessValueCategory,
  formatPotentialSaving,
  formatROI,
  buildEstimatedBusinessValue,
  collectBusinessImpacts,
} from "./business-opportunity";

export {
  assignOpportunityOwner,
  buildOwnerAssignments,
  getOwnerMatrix,
} from "./owner";

export {
  assignExecutionWindow,
  applyExecutionWindows,
  getExecutionWindowMatrix,
} from "./action-window";

export {
  normalizeOpportunityInput,
  mapToMissionControl,
  mapToBoilerWorkspace,
  countHealthyCapabilities,
} from "./mapping";

export {
  runEngineeringOpportunity,
  ENGINEERING_OPPORTUNITY_MODULE_METADATA as OPPORTUNITY_ENGINE_METADATA,
  getOpportunityPatterns as getPatterns,
} from "./opportunity-engine";

export {
  runEngineeringOpportunityQuery,
  getTopOpportunity,
  getOpportunityQueue,
  getFuelOpportunities,
  getWaterOpportunities,
  getSteamOpportunities,
  getMaintenanceOpportunities,
  getOwnerAssignmentsQuery as getOwnerAssignments,
} from "./query";
