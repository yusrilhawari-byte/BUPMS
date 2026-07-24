import type { EngineeringDecision } from "@/features/engineering-decision/types/decision.types";
import type {
  ExecutionPlan,
  WorkOrderTemplate,
} from "@/features/engineering-work-order/types/work-order.types";
import {
  HOURS_PER_SHIFT,
  MANPOWER_DEFAULTS,
} from "@/features/engineering-work-order/constants/work-order-config";
import { formatDuration } from "@/features/engineering-work-order/shared/validation.helper";

/** Builds execution plan from template and decision context. */
export function buildExecutionPlan(
  template: WorkOrderTemplate,
  decision: EngineeringDecision
): ExecutionPlan {
  const difficultyFactor = MANPOWER_DEFAULTS[decision.implementationDifficulty] ?? template.baseManpower;
  const manpower = Math.max(template.baseManpower, Math.round(difficultyFactor * 0.7));

  const durationHours = adjustDuration(template.estimatedDurationHours, decision);
  const manhours = manpower * durationHours;

  return {
    duration: formatDuration(durationHours),
    durationHours,
    manpower,
    department: template.requiredDepartment,
    skill: template.requiredSkill,
    window: decision.implementationWindow,
    manhours,
  };
}

/** Adjusts duration based on decision difficulty and shutdown requirement. */
function adjustDuration(baseHours: number, decision: EngineeringDecision): number {
  let hours = baseHours;
  if (decision.implementationDifficulty === "high") hours *= 1.5;
  if (decision.implementationDifficulty === "low") hours *= 0.75;
  if (decision.shutdownRequired) hours += 4;
  return Math.round(hours * 10) / 10;
}

export const executionPlanner = {
  build: buildExecutionPlan,
};
