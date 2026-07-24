import type { TriggeredRule } from "@/features/engineering-rule/types/rule.types";
import type { FindingEvidence } from "@/features/engineering-finding/types/finding.types";

/** Parses a matched condition string into field and value parts. */
function parseCondition(condition: string): { field: string; value: string } {
  const match = condition.match(/^(.+?)\s+(EQUAL|NOT_EQUAL|GREATER_THAN|LESS_THAN|IN|NOT_IN|BETWEEN|EXISTS)\s+/);
  const field = match?.[1]?.trim() ?? "unknown";
  const valueMatch = condition.match(/\(actual:\s*(.+?)\)/);
  const value = valueMatch?.[1] ?? condition;
  return { field, value };
}

/** Aggregates evidence from a single triggered rule. */
export function aggregateRuleEvidence(rule: TriggeredRule): FindingEvidence[] {
  const evidence: FindingEvidence[] = [];

  evidence.push({
    sourceRule: rule.ruleCode,
    field: "triggerReason",
    value: rule.triggerReason,
    reason: rule.recommendedAction,
  });

  for (const condition of rule.matchedConditions) {
    const parsed = parseCondition(condition);
    evidence.push({
      sourceRule: rule.ruleCode,
      field: parsed.field,
      value: parsed.value,
      reason: condition,
    });
  }

  return evidence;
}

/** Aggregates evidence from multiple triggered rules, deduplicated by sourceRule+field. */
export function aggregateEvidence(rules: TriggeredRule[]): FindingEvidence[] {
  const seen = new Set<string>();
  const evidence: FindingEvidence[] = [];

  for (const rule of rules) {
    for (const item of aggregateRuleEvidence(rule)) {
      const key = `${item.sourceRule}:${item.field}`;
      if (seen.has(key)) continue;
      seen.add(key);
      evidence.push(item);
    }
  }

  return evidence;
}

export const evidenceAggregator = {
  name: "evidence-aggregator",
  aggregate: aggregateEvidence,
};
