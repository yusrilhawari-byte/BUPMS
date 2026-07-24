import type { PerformanceSnapshot } from "@/features/engineering-performance/types/performance.types";
import type {
  RuleCondition,
  RuleConditionGroup,
} from "@/features/engineering-rule/types/rule.types";
import {
  evaluateOperator,
  formatConditionReason,
} from "@/features/engineering-rule/conditions/operators";
import { resolveSnapshotField } from "@/features/engineering-rule/shared/snapshot-path.helper";

export type ConditionEvaluationResult = {
  matched: boolean;
  matchedConditions: string[];
  reasons: string[];
};

/** Evaluates a single condition against a PerformanceSnapshot. */
export function evaluateCondition(
  snapshot: PerformanceSnapshot,
  condition: RuleCondition
): { matched: boolean; reason: string } {
  const actual = resolveSnapshotField(snapshot, condition.field);
  const matched = evaluateOperator(
    condition.operator,
    actual,
    condition.value,
    condition.valueTo
  );

  return {
    matched,
    reason: formatConditionReason(
      condition.field,
      condition.operator,
      actual,
      condition.value
    ),
  };
}

/** Evaluates a condition group with AND/OR logic. */
export function evaluateConditionGroup(
  snapshot: PerformanceSnapshot,
  group: RuleConditionGroup
): ConditionEvaluationResult {
  const results = group.conditions.map((c) => evaluateCondition(snapshot, c));
  const matchedConditions: string[] = [];
  const reasons: string[] = [];

  for (const result of results) {
    reasons.push(result.reason);
    if (result.matched) matchedConditions.push(result.reason);
  }

  let matched: boolean;

  if (group.logical === "AND") {
    matched = results.every((r) => r.matched);
  } else {
    matched = results.some((r) => r.matched);
  }

  return { matched, matchedConditions, reasons };
}

export const conditionEngine = {
  name: "condition-engine",
  evaluate: evaluateConditionGroup,
};
