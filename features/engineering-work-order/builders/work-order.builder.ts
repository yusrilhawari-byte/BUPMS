import { generateId } from "@/lib/core/utils/id";
import type { EngineeringDecision } from "@/features/engineering-decision/types/decision.types";
import type {
  EngineeringWorkOrder,
  WorkOrderTemplate,
  WorkOrderStatus,
} from "@/features/engineering-work-order/types/work-order.types";
import { buildExecutionPlan } from "@/features/engineering-work-order/planner/execution.planner";
import { evaluatePermitRequirements } from "@/features/engineering-work-order/permit/permit.engine";
import { estimateResources } from "@/features/engineering-work-order/resources/resource.estimator";
import { mapDecisionToExecutionCategory } from "@/features/engineering-work-order/scheduler/work-order.scheduler";
import { workOrderRegistry } from "@/features/engineering-work-order/registry/work-order-registry";
import { formatDowntime } from "@/features/engineering-work-order/shared/validation.helper";

/** Maps decision urgency to initial work order status. */
function mapToStatus(decision: EngineeringDecision): WorkOrderStatus {
  if (decision.urgency === "IMMEDIATE" || decision.urgency === "TODAY") return "SCHEDULED";
  if (decision.urgency === "ACCEPTED_RISK") return "DRAFT";
  return "PLANNED";
}

/** Builds a work order from template and decision. */
export function buildWorkOrderFromDecision(
  template: WorkOrderTemplate,
  decision: EngineeringDecision
): EngineeringWorkOrder {
  const plan = buildExecutionPlan(template, decision);
  const permit = evaluatePermitRequirements(template, decision);
  const resources = estimateResources(template, decision, plan);
  const executionCategory = mapDecisionToExecutionCategory(decision);

  const downtimeHours = decision.shutdownRequired
    ? template.estimatedDowntimeHours
    : 0;

  return {
    id: generateId(),
    code: template.code,
    title: template.title,
    category: template.category,
    linkedDecision: decision.code,
    priority: decision.priority,
    executionCategory,
    estimatedDuration: plan.duration,
    estimatedCost: resources.estimatedCost,
    estimatedDowntime: formatDowntime(downtimeHours),
    requiredSkill: template.requiredSkill,
    requiredDepartment: template.requiredDepartment,
    requiredManpower: resources.manpower,
    requiredTools: resources.tools,
    requiredSpareParts: resources.spareParts,
    shutdownRequired: decision.shutdownRequired || template.shutdownRequired,
    permitRequired: permit.permitRequired,
    lotoRequired: permit.lotoRequired,
    riskLevel: template.riskLevel,
    executionSteps: template.executionSteps,
    verificationChecklist: template.verificationChecklist,
    completionCriteria: template.completionCriteria,
    status: mapToStatus(decision),
    metadata: {
      linkedRecommendation: decision.recommendationReference,
      decisionScore: decision.decisionScore,
      decisionUrgency: decision.urgency,
      permitType: permit.permitType,
      permitNotes: permit.notes,
      manhours: resources.manhours,
      durationHours: plan.durationHours,
      implementationWindow: decision.implementationWindow,
      estimatedROI: decision.estimatedROI,
      downtimeHours,
    },
  };
}

/** Builds work orders from all decisions using registry templates. */
export function buildWorkOrdersFromDecisions(
  decisions: EngineeringDecision[],
  templates?: WorkOrderTemplate[]
): EngineeringWorkOrder[] {
  const registry = templates ?? workOrderRegistry.list();
  const workOrders: EngineeringWorkOrder[] = [];

  for (const decision of decisions) {
    const matched = registry.filter((t) => t.decisionCodes.includes(decision.code));
    for (const template of matched) {
      workOrders.push(buildWorkOrderFromDecision(template, decision));
    }
  }

  return workOrders;
}

export const workOrderBuilder = {
  build: buildWorkOrderFromDecision,
  buildFromDecisions: buildWorkOrdersFromDecisions,
};
