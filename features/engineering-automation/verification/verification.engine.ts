import { generateId } from "@/lib/core/utils/id";
import type { EngineeringWorkOrder } from "@/features/engineering-work-order/types/work-order.types";
import type {
  AutomationTemplate,
  VerificationPlan,
  VerificationStatus,
} from "@/features/engineering-automation/types/automation.types";
import { DEFAULT_MAX_REOPEN_ATTEMPTS } from "@/features/engineering-automation/constants/automation-config";

/** Merges verification criteria from template and work order. */
function mergeVerificationCriteria(
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): string[] {
  const criteria = new Set<string>(template.verificationCriteria);

  for (const criterion of workOrder.completionCriteria) {
    criteria.add(criterion);
  }

  for (const item of workOrder.verificationChecklist) {
    criteria.add(`Verify: ${item}`);
  }

  return Array.from(criteria);
}

/** Builds verification plan for an automation. */
export function buildVerificationPlan(
  automationId: string,
  automationCode: string,
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): VerificationPlan {
  return {
    id: generateId(),
    automationId,
    automationCode,
    criteria: mergeVerificationCriteria(template, workOrder),
    checklistItems: workOrder.verificationChecklist,
    reopenOnFailure: template.reopenOnFailure,
    maxReopenAttempts: template.maxReopenAttempts ?? DEFAULT_MAX_REOPEN_ATTEMPTS,
    status: "PENDING",
  };
}

/** Builds verification plans for multiple automations. */
export function buildVerificationPlans(
  pairs: {
    automationId: string;
    automationCode: string;
    template: AutomationTemplate;
    workOrder: EngineeringWorkOrder;
  }[]
): VerificationPlan[] {
  return pairs.map((pair) =>
    buildVerificationPlan(
      pair.automationId,
      pair.automationCode,
      pair.template,
      pair.workOrder
    )
  );
}

/** Evaluates verification outcome and determines if reopen is required. */
export function evaluateVerificationOutcome(
  plan: VerificationPlan,
  passedCriteria: string[],
  currentReopenCount: number
): { status: VerificationStatus; reopen: boolean } {
  const allPassed = plan.criteria.every((c) => passedCriteria.includes(c));

  if (allPassed) {
    return { status: "VERIFIED", reopen: false };
  }

  const canReopen =
    plan.reopenOnFailure && currentReopenCount < plan.maxReopenAttempts;

  return {
    status: canReopen ? "REOPENED" : "FAILED",
    reopen: canReopen,
  };
}

export const verificationEngine = {
  build: buildVerificationPlan,
  buildAll: buildVerificationPlans,
  evaluate: evaluateVerificationOutcome,
};
