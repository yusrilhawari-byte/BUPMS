/**
 * Explainability Engine — public API.
 * Deterministic engineering explanations for BUPMS.
 */

export type {
  ExplainabilityConfidenceLevel,
  ExplanationSourceType,
  ExplanationRegistryEntry,
  ExplainabilityConfidenceFactor,
  ExplainabilityConfidenceBreakdown,
  MatchedRuleExplanation,
  EvidenceChainItem,
  AlternativeCauseExplanation,
  RejectedReason,
  ExplainabilityAiMetadata,
  ExplainabilityHistorianMetadata,
  ExplainabilityDigitalTwinMetadata,
  ExplainabilityPlannerMetadata,
  NormalizedExplainabilityContext,
  EngineeringExplanation,
  EngineeringExplanationInput,
} from "./types";

export {
  EXPLAINABILITY_CAPABILITIES,
  EXPLAINABILITY_MODULE_METADATA,
} from "./metadata";
export type { ExplainabilityCapabilityMetadata } from "./metadata";

export {
  EXPLAINABILITY_REGISTRY,
  getExplanationEntryById,
  getEntriesByConclusionType,
} from "./registry";

export {
  buildEngineeringExplanation as buildEngineeringExplanationCore,
  EXPLAINABILITY_MODULE_METADATA as EXPLANATION_BUILDER_METADATA,
} from "./explanation-builder";

export { buildEvidenceChain } from "./evidence-chain";

export {
  buildConfidenceBreakdown,
  deriveExplainabilityConfidenceLevel,
} from "./confidence-breakdown";

export {
  buildMatchedRules,
  buildRuleTrace,
  buildDisciplineTrace,
  buildSignalTrace,
} from "./rule-trace";

export {
  buildAlternativeCauses,
  buildRejectedReasons,
  findPrimaryCause,
} from "./alternative-causes";

export { buildAssumptionTrace } from "./assumption-trace";

export {
  normalizeExplainabilityInput,
  mapToMissionControl,
  mapToEvidenceDrawer,
  mapToReports,
  mapToHistorian,
  mapToDigitalTwin,
  mapToPlanner,
  mapToCmms,
  mapToAiGrounding,
} from "./mapping";

export {
  findEvidenceQuery as findEvidence,
  findRuleTraceQuery as findRuleTrace,
  findAlternativeCausesQuery as findAlternativeCauses,
  findConfidenceBreakdownQuery as findConfidenceBreakdown,
  findPrimaryCauseQuery,
  buildEngineeringExplanation,
} from "./query";
