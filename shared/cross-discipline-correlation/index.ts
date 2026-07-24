/**
 * Cross Discipline Correlation Engine — public API.
 * Deterministic reasoning across discipline outputs only.
 */

export type {
  CrossDisciplineId,
  CrossDisciplineConfidenceLevel,
  CrossDisciplinePriority,
  CapabilitySignalState,
  NormalizedCapabilitySnapshot,
  NormalizedDisciplineSnapshot,
  NormalizedCrossDisciplineContext,
  CrossDisciplineCorrelationRule,
  RuleEvaluationResult,
  CrossDisciplineCorrelationFinding,
  CrossDisciplineConfidenceBreakdown,
  CrossDisciplineExecutiveRecommendation,
  CrossDisciplineAiMetadata,
  CrossDisciplineHistorianMetadata,
  CrossDisciplineDigitalTwinMetadata,
  CrossDisciplineCorrelationResult,
  CrossDisciplineCorrelationInput,
} from "./types";

export {
  CROSS_DISCIPLINE_CAPABILITIES,
  CROSS_DISCIPLINE_MODULE_METADATA,
} from "./metadata";
export type { CrossDisciplineCapabilityMetadata } from "./metadata";

export {
  CROSS_DISCIPLINE_CORRELATION_REGISTRY,
  getCorrelationRuleById,
  getRulesByDiscipline,
  getRulesByRecommendationGroup,
} from "./registry";

export {
  RELATIONSHIP_STRENGTH_ORDER,
  PRIORITY_ORDER,
  PRIORITY_LABELS,
  comparePriority,
  priorityFromRulePriority,
  strengthFromRulePriority,
} from "./relationship";

export {
  RULE_EVALUATORS,
  evaluateCorrelationRule,
  evaluateAllCorrelationRules,
} from "./rule-runner";

export { normalizeCrossDisciplineInput } from "./mapping";

export {
  buildCorrelationFindings,
  publishCrossDisciplineSignals,
} from "./correlation";

export {
  deriveCrossDisciplineConfidenceLevel,
  calculateFindingConfidence,
  buildOverallConfidenceBreakdown,
} from "./confidence";

export {
  buildCrossDisciplineEvidencePackage,
  extractEvidenceForRule,
} from "./evidence";
export type { CrossDisciplineEvidencePackage } from "./evidence";

export {
  buildCorrelationBusinessImpact,
  aggregateCorrelationBusinessImpact,
} from "./business-impact";

export { buildExecutiveRecommendation } from "./recommendation";

export {
  runCrossDisciplineCorrelation,
} from "./engine";

export {
  findRootCause,
  findBusinessCriticalIssues,
  findEvidence,
  findSupportingDisciplines,
  findSupportingKPIs,
  findEngineeringPriority,
  runAndFindRootCause,
} from "./query";
