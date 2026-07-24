import type { EngineeringDecision } from "@/features/engineering-decision/types/decision.types";
import type {
  PermitRequirement,
  PermitType,
  WorkOrderTemplate,
} from "@/features/engineering-work-order/types/work-order.types";

/** Evaluates permit and LOTO requirements for a work order. */
export function evaluatePermitRequirements(
  template: WorkOrderTemplate,
  decision: EngineeringDecision
): PermitRequirement {
  const permitType = resolvePermitType(template, decision);
  const permitRequired = permitType !== "NONE";
  const lotoRequired = template.lotoRequired || decision.shutdownRequired;

  const notes = buildPermitNotes(permitType, lotoRequired, decision);

  return { permitRequired, permitType, lotoRequired, notes };
}

/** Resolves permit type from template and decision context. */
function resolvePermitType(
  template: WorkOrderTemplate,
  decision: EngineeringDecision
): PermitType {
  if (template.permitType !== "NONE") return template.permitType;

  if (decision.shutdownRequired) return "GENERAL";
  if (template.category === "combustion") return "HOT_WORK";
  if (template.category === "electrical") return "ELECTRICAL";

  return "NONE";
}

/** Builds permit requirement notes. */
function buildPermitNotes(
  permitType: PermitType,
  lotoRequired: boolean,
  decision: EngineeringDecision
): string {
  const parts: string[] = [];

  if (permitType !== "NONE") {
    parts.push(`${permitType} permit required before work commencement.`);
  }

  if (lotoRequired) {
    parts.push("LOTO procedure mandatory — verify zero energy state.");
  }

  if (decision.priority === "CRITICAL") {
    parts.push("Critical priority — expedite permit approval.");
  }

  return parts.join(" ") || "Standard work permit procedures apply.";
}

export const permitEngine = {
  evaluate: evaluatePermitRequirements,
};
