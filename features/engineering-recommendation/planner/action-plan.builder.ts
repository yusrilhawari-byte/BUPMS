import type {
  ActionPlan,
  ActionPlanCategory,
} from "@/features/engineering-recommendation/types/recommendation.types";
import type { EngineeringFinding } from "@/features/engineering-finding/types/finding.types";
import type { RecommendationTemplate } from "@/features/engineering-recommendation/types/recommendation.types";
import { mapUrgencyToActionPlan } from "@/features/engineering-recommendation/ranking/ranking.engine";

/** Builds an action plan from template and finding urgency. */
export function buildActionPlan(
  template: RecommendationTemplate,
  finding: EngineeringFinding
): ActionPlan {
  const category = mapUrgencyToActionPlan(finding.urgency);

  return {
    category,
    steps: [...template.actionPlanSteps],
    estimatedDuration: template.actionPlanDuration,
  };
}

/** Builds action plan with explicit category override. */
export function buildActionPlanWithCategory(
  template: RecommendationTemplate,
  category: ActionPlanCategory
): ActionPlan {
  return {
    category,
    steps: [...template.actionPlanSteps],
    estimatedDuration: template.actionPlanDuration,
  };
}

export const actionPlanBuilder = {
  build: buildActionPlan,
  buildWithCategory: buildActionPlanWithCategory,
};
