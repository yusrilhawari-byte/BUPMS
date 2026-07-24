import type { Timestamp } from "@/lib/core/types/common";

/** Rule category grouping. */
export type RuleCategory =
  | "combustion"
  | "heat-transfer"
  | "water"
  | "energy"
  | "safety"
  | "steam"
  | "utilities"
  | "boiler";

/** Rule severity level. */
export type RuleSeverity = "low" | "medium" | "high" | "critical";

/** Computed rule priority. */
export type RulePriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

/** Condition comparison operators. */
export type ConditionOperator =
  | "EQUAL"
  | "NOT_EQUAL"
  | "GREATER_THAN"
  | "GREATER_EQUAL"
  | "LESS_THAN"
  | "LESS_EQUAL"
  | "BETWEEN"
  | "IN"
  | "NOT_IN"
  | "EXISTS";

/** Logical operators for condition groups. */
export type LogicalOperator = "AND" | "OR";

/** Single condition evaluated against PerformanceSnapshot. */
export type RuleCondition = {
  field: string;
  operator: ConditionOperator;
  value?: unknown;
  valueTo?: unknown;
};

/** Condition group with logical operator. */
export type RuleConditionGroup = {
  logical: LogicalOperator;
  conditions: RuleCondition[];
};

/** Engineering rule definition. */
export type EngineeringRule = {
  id: string;
  code: string;
  name: string;
  category: RuleCategory;
  severity: RuleSeverity;
  priority: RulePriority;
  confidenceWeight: number;
  enabled: boolean;
  description: string;
  conditions: RuleConditionGroup;
  actions: string[];
  references: string[];
  version: string;
};

/** Triggered rule output from evaluation. */
export type TriggeredRule = {
  ruleId: string;
  ruleCode: string;
  ruleName: string;
  category: RuleCategory;
  severity: RuleSeverity;
  priority: RulePriority;
  confidence: number;
  status: "triggered" | "passed" | "ignored";
  triggerReason: string;
  recommendedAction: string;
  matchedConditions: string[];
  evaluatedAt: Timestamp;
};

/** Rule evaluation report. */
export type RuleEvaluationReport = {
  totalRules: number;
  triggered: number;
  passed: number;
  ignored: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  summary: string[];
  triggeredRules: TriggeredRule[];
  evaluatedAt: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Impact level for priority matrix. */
export type ImpactLevel = 1 | 2 | 3 | 4;

/** Urgency level for priority matrix. */
export type UrgencyLevel = 1 | 2 | 3 | 4;
