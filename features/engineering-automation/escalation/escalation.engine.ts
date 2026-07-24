import { generateId } from "@/lib/core/utils/id";
import type { EngineeringWorkOrder } from "@/features/engineering-work-order/types/work-order.types";
import type {
  AutomationTemplate,
  EscalationPlan,
  EscalationTier,
  EscalationTierEntry,
} from "@/features/engineering-automation/types/automation.types";
import {
  ESCALATION_TIER_HOURS,
  ESCALATION_TIER_LABELS,
} from "@/features/engineering-automation/constants/automation-config";

/** Adjusts escalation hours based on work order risk. */
function adjustTriggerHours(baseHours: number, riskLevel: string): number {
  if (riskLevel === "CRITICAL") return Math.max(1, Math.round(baseHours * 0.5));
  if (riskLevel === "HIGH") return Math.max(2, Math.round(baseHours * 0.75));
  return baseHours;
}

/** Builds escalation tiers from template with risk adjustment. */
function buildEscalationTiers(
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): EscalationTierEntry[] {
  const tiers: EscalationTier[] = ["REMINDER", "ESCALATION", "CRITICAL"];

  if (template.escalationTiers.length > 0) {
    return template.escalationTiers.map((tier) => ({
      tier: tier.tier,
      triggerAfterHours: adjustTriggerHours(tier.triggerAfterHours, workOrder.riskLevel),
      notifyRoles: tier.notifyRoles,
      action: tier.action,
    }));
  }

  return tiers.map((tier) => ({
    tier,
    triggerAfterHours: adjustTriggerHours(ESCALATION_TIER_HOURS[tier], workOrder.riskLevel),
    notifyRoles:
      tier === "REMINDER"
        ? ["OPERATOR"]
        : tier === "ESCALATION"
          ? ["SUPERVISOR"]
          : ["MANAGER"],
    action: `${ESCALATION_TIER_LABELS[tier]} — notify assigned roles for ${workOrder.title}`,
  }));
}

/** Builds escalation plan for an automation. */
export function buildEscalationPlan(
  automationId: string,
  automationCode: string,
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): EscalationPlan {
  return {
    id: generateId(),
    automationId,
    automationCode,
    tiers: buildEscalationTiers(template, workOrder),
  };
}

/** Builds escalation plans for multiple automations. */
export function buildEscalationPlans(
  pairs: {
    automationId: string;
    automationCode: string;
    template: AutomationTemplate;
    workOrder: EngineeringWorkOrder;
  }[]
): EscalationPlan[] {
  return pairs.map((pair) =>
    buildEscalationPlan(
      pair.automationId,
      pair.automationCode,
      pair.template,
      pair.workOrder
    )
  );
}

/** Returns the next escalation tier after a given tier. */
export function getNextEscalationTier(current: EscalationTier): EscalationTier | null {
  if (current === "REMINDER") return "ESCALATION";
  if (current === "ESCALATION") return "CRITICAL";
  return null;
}

export const escalationEngine = {
  build: buildEscalationPlan,
  buildAll: buildEscalationPlans,
  getNextTier: getNextEscalationTier,
};
