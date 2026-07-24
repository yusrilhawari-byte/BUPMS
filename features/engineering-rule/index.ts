// Types
export type {
  RuleCategory,
  RuleSeverity,
  RulePriority,
  ConditionOperator,
  LogicalOperator,
  RuleCondition,
  RuleConditionGroup,
  EngineeringRule,
  TriggeredRule,
  RuleEvaluationReport,
  ImpactLevel,
  UrgencyLevel,
} from "@/features/engineering-rule/types";

// Constants
export {
  SEVERITY_IMPACT_MAP,
  HEALTH_URGENCY_BOUNDARIES,
  SEVERITY_CONFIDENCE_BONUS,
  PRIORITY_MATRIX,
  DEFAULT_RULE_VERSION,
  KPI_FIELDS,
  SNAPSHOT_FIELDS,
  RULE_CATEGORIES,
} from "@/features/engineering-rule/constants";

// Shared
export {
  resolveSnapshotField,
  findKpi,
  isKpiDegraded,
  isKpiCritical,
  validateSnapshotInput,
} from "@/features/engineering-rule/shared";

// Conditions
export {
  evaluateCondition,
  evaluateConditionGroup,
  conditionEngine,
} from "@/features/engineering-rule/conditions/condition-engine";

export {
  evaluateOperator,
  formatConditionReason,
} from "@/features/engineering-rule/conditions/operators";

// Confidence
export {
  computeConfidence,
  computeRuleConfidence,
  confidenceEngine,
} from "@/features/engineering-rule/confidence/confidence.engine";

export type { ConfidenceInput } from "@/features/engineering-rule/confidence/confidence.engine";

// Priority
export {
  severityToImpact,
  snapshotToUrgency,
  computePriority,
  computeRulePriority,
  priorityEngine,
} from "@/features/engineering-rule/priority/priority.engine";

// Definitions
export { SEED_RULES } from "@/features/engineering-rule/definitions/seed-rules";

// Registry
export { RuleRegistry, ruleRegistry } from "@/features/engineering-rule/registry/rule-registry";

// Evaluators
export {
  evaluateRules,
  evaluateRuleById,
  evaluateRulesByCategory,
  ruleEvaluator,
} from "@/features/engineering-rule/evaluators/rule-evaluator";

export type { RuleEvaluationResult } from "@/features/engineering-rule/evaluators/rule-evaluator";

// Builders
export { buildRuleEvaluationReport } from "@/features/engineering-rule/builders/report.builder";

// Services
export {
  RuleService,
  ruleService,
  evaluateAndReport,
} from "@/features/engineering-rule/services/rule.service";
