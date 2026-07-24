import type { EngineeringDecision } from "@/features/engineering-decision/types/decision.types";
import type {
  ExecutionPlan,
  ResourceEstimate,
  WorkOrderTemplate,
} from "@/features/engineering-work-order/types/work-order.types";
import { MANPOWER_DEFAULTS } from "@/features/engineering-work-order/constants/work-order-config";

/** Estimates resources for a work order from template and decision. */
export function estimateResources(
  template: WorkOrderTemplate,
  decision: EngineeringDecision,
  plan: ExecutionPlan
): ResourceEstimate {
  const difficultyManpower = MANPOWER_DEFAULTS[decision.implementationDifficulty] ?? template.baseManpower;
  const manpower = Math.max(plan.manpower, Math.round(difficultyManpower * 0.8));

  const tools = [...template.defaultTools];
  const spareParts = [...template.defaultSpareParts];

  if (decision.shutdownRequired) {
    tools.push("LOTO kit", "Gas detector");
  }

  const estimatedCost = Math.round(
    decision.estimatedCost * template.estimatedCostMultiplier
  );

  return {
    manpower,
    tools,
    spareParts,
    manhours: manpower * plan.durationHours,
    estimatedCost: estimatedCost > 0 ? estimatedCost : template.estimatedDurationHours * 500 * manpower,
  };
}

export const resourceEstimator = {
  estimate: estimateResources,
};
