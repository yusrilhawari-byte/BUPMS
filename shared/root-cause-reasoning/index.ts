/**
 * Root Cause Reasoning Engine — public API.
 * Deterministic WHY reasoning across discipline outputs.
 */

export type {
  ReasoningDisciplineId,
  ReasoningConfidenceLevel,
  ReasoningProblemType,
  VerificationPriority,
  RootCauseReasoningRule,
  NormalizedFinding,
  NormalizedReasoningContext,
  EvidenceAttachment,
  RootCauseHypothesis,
  VerificationStep,
  ReasoningChainResult,
  ReasoningConfidenceBreakdown,
  ReasoningAiMetadata,
  ReasoningHistorianMetadata,
  ReasoningDigitalTwinMetadata,
  ReasoningPlannerMetadata,
  RootCauseReasoningResult,
  RootCauseReasoningInput,
} from "./types";

export {
  ROOT_CAUSE_REASONING_CAPABILITIES,
  ROOT_CAUSE_REASONING_MODULE_METADATA,
} from "./metadata";
export type { ReasoningCapabilityMetadata } from "./metadata";

export {
  ROOT_CAUSE_REASONING_REGISTRY,
  getReasoningRuleById,
  getRulesByProblemType,
} from "./registry";

export {
  ACTIVATION_EVALUATORS,
  evaluateRuleActivation,
  evaluateAllActivations,
  generateHypotheses,
  rankHypotheses,
  getMostProbableHypothesis,
  deriveConfidenceLevel,
} from "./hypothesis";
export type { ActivationResult } from "./hypothesis";

export {
  buildSupportingEvidence,
  buildContradictingEvidence,
  aggregateEvidence,
  findEvidenceForRule,
} from "./evidence";

export {
  calculateHypothesisConfidence,
  buildOverallConfidenceBreakdown,
} from "./confidence";

export {
  buildVerificationPlan,
  buildVerificationTrace,
  aggregateVerificationPlans,
  estimateTotalDuration,
} from "./verification";

export {
  buildChainRecommendation,
  buildRecommendedActions,
  buildExpectedBusinessBenefit,
} from "./recommendation";

export {
  normalizeReasoningInput,
  mapToMissionControlReasoning,
  mapToEvidenceDrawer,
  mapToHistorian,
  mapToDigitalTwin,
  mapToPlanner,
  mapToCmms,
  mapToReports,
  extractTimelineContext,
} from "./mapping";

export {
  runRootCauseReasoning,
  ROOT_CAUSE_REASONING_MODULE_METADATA as REASONING_ENGINE_METADATA,
} from "./reasoning-engine";

export {
  runRootCauseReasoningQuery,
  findMostProbableCause,
  findAlternativeCauses,
  findSupportingEvidence,
  findContradictingEvidence,
  findVerificationPlan,
  findRecommendedActions,
  findReasoningTrace,
} from "./query";
