import type { PerformanceSnapshot } from "@/features/engineering-performance/types/performance.types";
import type {
  EngineeringRule,
  TriggeredRule,
} from "@/features/engineering-rule/types/rule.types";
import { evaluateConditionGroup } from "@/features/engineering-rule/conditions/condition-engine";
import { computeRuleConfidence } from "@/features/engineering-rule/confidence/confidence.engine";
import { computeRulePriority } from "@/features/engineering-rule/priority/priority.engine";
import { ruleRegistry } from "@/features/engineering-rule/registry/rule-registry";

function evaluateSingleRule(
  rule: EngineeringRule,
  snapshot: PerformanceSnapshot
): TriggeredRule {
  if (!rule.enabled) {
    return {
      ruleId: rule.id,
      ruleCode: rule.code,
      ruleName: rule.name,
      category: rule.category,
      severity: rule.severity,
      priority: rule.priority,
      confidence: 0,
      status: "ignored",
      triggerReason: "Rule is disabled.",
      recommendedAction: rule.actions[0] ?? "No action defined.",
      matchedConditions: [],
      evaluatedAt: new Date().toISOString(),
    };
  }

  const evaluation = evaluateConditionGroup(snapshot, rule.conditions);
  const matchedCount = evaluation.matchedConditions.length;
  const confidence = computeRuleConfidence(
    rule.confidenceWeight,
    rule.severity,
    rule.conditions,
    matchedCount
  );
  const priority = computeRulePriority(rule.severity, snapshot);

  if (evaluation.matched) {
    return {
      ruleId: rule.id,
      ruleCode: rule.code,
      ruleName: rule.name,
      category: rule.category,
      severity: rule.severity,
      priority,
      confidence,
      status: "triggered",
      triggerReason: evaluation.matchedConditions.join("; ") || rule.description,
      recommendedAction: rule.actions.join("; "),
      matchedConditions: evaluation.matchedConditions,
      evaluatedAt: new Date().toISOString(),
    };
  }

  return {
    ruleId: rule.id,
    ruleCode: rule.code,
    ruleName: rule.name,
    category: rule.category,
    severity: rule.severity,
    priority: rule.priority,
    confidence: 0,
    status: "passed",
    triggerReason: "All conditions not met — rule passed.",
    recommendedAction: "No action required.",
    matchedConditions: [],
    evaluatedAt: new Date().toISOString(),
  };
}

export type RuleEvaluationResult = {
  triggered: TriggeredRule[];
  passed: TriggeredRule[];
  ignored: TriggeredRule[];
  all: TriggeredRule[];
};

/**
 * Evaluates all registered rules against a PerformanceSnapshot.
 * Reads exclusively from RuleRegistry — no hardcoded rules.
 */
export function evaluateRules(snapshot: PerformanceSnapshot): RuleEvaluationResult {
  const rules = ruleRegistry.list();
  const all = rules.map((rule) => evaluateSingleRule(rule, snapshot));

  return {
    triggered: all.filter((r) => r.status === "triggered"),
    passed: all.filter((r) => r.status === "passed"),
    ignored: all.filter((r) => r.status === "ignored"),
    all,
  };
}

/** Evaluates a single rule by ID. */
export function evaluateRuleById(
  ruleId: string,
  snapshot: PerformanceSnapshot
): TriggeredRule | null {
  const rule = ruleRegistry.get(ruleId);
  if (!rule) return null;
  return evaluateSingleRule(rule, snapshot);
}

/** Evaluates rules filtered by category. */
export function evaluateRulesByCategory(
  category: EngineeringRule["category"],
  snapshot: PerformanceSnapshot
): RuleEvaluationResult {
  const rules = ruleRegistry.listByCategory(category);
  const all = rules.map((rule) => evaluateSingleRule(rule, snapshot));

  return {
    triggered: all.filter((r) => r.status === "triggered"),
    passed: all.filter((r) => r.status === "passed"),
    ignored: all.filter((r) => r.status === "ignored"),
    all,
  };
}

export const ruleEvaluator = {
  name: "rule-evaluator",
  evaluate: evaluateRules,
};
