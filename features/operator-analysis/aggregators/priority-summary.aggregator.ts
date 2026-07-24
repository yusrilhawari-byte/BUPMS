import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";
import type { OperatorActionItem } from "@/features/operator-analysis/types";
import { PRIORITY_ORDER } from "@/features/operator-analysis/constants";

export function aggregatePrioritySummary(
  result: EngineeringExecutionResult
): OperatorActionItem[] {
  const actions: OperatorActionItem[] = [];

  for (const wo of result.workOrderReport?.workOrders ?? []) {
    actions.push({
      id: wo.id,
      title: wo.title,
      urgency: wo.priority,
      description: wo.linkedDecision || wo.title,
    });
  }

  for (const decision of result.decisionReport?.decisions ?? []) {
    if (decision.priority !== "CRITICAL" && decision.priority !== "HIGH") continue;
    actions.push({
      id: decision.id,
      title: decision.title,
      urgency: decision.priority,
      description: decision.description,
    });
  }

  for (const rec of result.recommendationReport?.recommendations ?? []) {
    if (rec.actionPlan.category !== "IMMEDIATE" && rec.actionPlan.category !== "TODAY") {
      continue;
    }
    actions.push({
      id: rec.id,
      title: rec.title,
      urgency: rec.actionPlan.category.replace(/_/g, " "),
      description: rec.actionPlan.steps[0] ?? rec.description,
    });
  }

  return actions
    .sort((a, b) => {
      const pa = PRIORITY_ORDER.indexOf(a.urgency as (typeof PRIORITY_ORDER)[number]);
      const pb = PRIORITY_ORDER.indexOf(b.urgency as (typeof PRIORITY_ORDER)[number]);
      return (pa >= 0 ? pa : 99) - (pb >= 0 ? pb : 99);
    })
    .slice(0, 5);
}
