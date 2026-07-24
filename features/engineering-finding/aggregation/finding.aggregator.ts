import type { RuleEvaluationReport } from "@/features/engineering-rule/types/rule.types";
import type { EngineeringFinding } from "@/features/engineering-finding/types/finding.types";
import { groupTriggeredRules } from "@/features/engineering-finding/grouping/grouping.engine";

/** Aggregates triggered rules from report into engineering findings. */
export function aggregateFindings(report: RuleEvaluationReport): EngineeringFinding[] {
  const triggered = report.triggeredRules.filter((r) => r.status === "triggered");

  if (triggered.length === 0) return [];

  const { findings } = groupTriggeredRules(triggered);

  return findings.sort((a, b) => {
    const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    const diff = severityOrder[a.severity] - severityOrder[b.severity];
    if (diff !== 0) return diff;
    return b.confidence - a.confidence;
  });
}

export const findingAggregator = {
  name: "finding-aggregator",
  aggregate: aggregateFindings,
};
