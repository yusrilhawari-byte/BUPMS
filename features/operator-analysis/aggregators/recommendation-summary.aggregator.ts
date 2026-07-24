import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";
import type { OperatorRecommendationItem } from "@/features/operator-analysis/types";
import { PRIORITY_ORDER } from "@/features/operator-analysis/constants";
import { categoryLabel } from "@/features/operator-analysis/utils";

export function aggregateRecommendationSummary(
  result: EngineeringExecutionResult,
  limit = 5
): OperatorRecommendationItem[] {
  const recommendations = result.recommendationReport?.recommendations ?? [];
  const decisions = result.decisionReport?.decisions ?? [];

  const fromRecs: OperatorRecommendationItem[] = recommendations.map((rec) => ({
    id: rec.id,
    title: rec.title,
    description: rec.description,
    priority: rec.priority,
    impact: rec.estimatedImpact,
    category: categoryLabel(rec.category),
    action: rec.actionPlan.steps[0] ?? rec.title,
  }));

  const fromDecisions: OperatorRecommendationItem[] = decisions
    .filter((d) => !fromRecs.some((r) => r.title === d.title))
    .map((d) => ({
      id: d.id,
      title: d.title,
      description: d.description,
      priority: d.priority,
      impact: d.expectedBenefit,
      category: d.urgency.replace(/_/g, " "),
      action: d.description,
    }));

  const combined = [...fromRecs, ...fromDecisions];

  return combined
    .sort(
      (a, b) =>
        PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority)
    )
    .slice(0, limit);
}
