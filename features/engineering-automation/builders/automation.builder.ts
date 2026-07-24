import { generateId } from "@/lib/core/utils/id";
import type { EngineeringWorkOrder } from "@/features/engineering-work-order/types/work-order.types";
import type {
  AutomationStatus,
  AutomationTemplate,
  EngineeringAutomation,
} from "@/features/engineering-automation/types/automation.types";
import { AUTOMATION_PRIORITY_WEIGHT } from "@/features/engineering-automation/constants/automation-config";
import { buildAssignments } from "@/features/engineering-automation/assignment/assignment.engine";
import { generateChecklist } from "@/features/engineering-automation/checklist/checklist.generator";
import { buildEscalationPlan } from "@/features/engineering-automation/escalation/escalation.engine";
import { automationRegistry } from "@/features/engineering-automation/registry/automation-registry";
import {
  computeScheduledAt,
  mapWorkOrderToScheduleWindow,
} from "@/features/engineering-automation/scheduler/automation.scheduler";
import { buildVerificationPlan } from "@/features/engineering-automation/verification/verification.engine";

/** Maps work order status to automation status. */
function mapToAutomationStatus(workOrder: EngineeringWorkOrder): AutomationStatus {
  if (workOrder.status === "IN_PROGRESS") return "IN_PROGRESS";
  if (workOrder.status === "COMPLETED") return "COMPLETED";
  if (workOrder.status === "SCHEDULED") return "SCHEDULED";
  return "PENDING";
}

/** Resolves dependency codes from template rules. */
function resolveDependencyCodes(template: AutomationTemplate): string[] {
  return template.dependencyRules.map((rule) => rule.dependsOnWorkOrderCode);
}

/** Builds a single automation from template and work order. */
export function buildAutomationFromWorkOrder(
  template: AutomationTemplate,
  workOrder: EngineeringWorkOrder
): EngineeringAutomation {
  const automationId = generateId();
  const scheduleWindow = mapWorkOrderToScheduleWindow(workOrder);

  const checklist = generateChecklist(automationId, template.code, template, workOrder);
  const escalation = buildEscalationPlan(automationId, template.code, template, workOrder);
  const verification = buildVerificationPlan(automationId, template.code, template, workOrder);
  const assignments = buildAssignments(automationId, template.code, template, workOrder);

  return {
    id: automationId,
    code: template.code,
    title: template.title,
    workOrderCode: workOrder.code,
    workOrderId: workOrder.id,
    scheduleWindow,
    priority: workOrder.priority,
    assignments,
    checklistId: checklist.id,
    escalationPlanId: escalation.id,
    verificationPlanId: verification.id,
    verificationRequired: verification.criteria.length > 0,
    status: mapToAutomationStatus(workOrder),
    scheduledAt: computeScheduledAt(scheduleWindow),
    estimatedDuration: workOrder.estimatedDuration,
    dependencyCodes: resolveDependencyCodes(template),
    metadata: {
      workOrderTitle: workOrder.title,
      workOrderCategory: workOrder.category,
      riskLevel: workOrder.riskLevel,
      priorityWeight: AUTOMATION_PRIORITY_WEIGHT[workOrder.priority],
      linkedDecision: workOrder.linkedDecision,
      shutdownRequired: workOrder.shutdownRequired,
      permitRequired: workOrder.permitRequired,
      lotoRequired: workOrder.lotoRequired,
    },
  };
}

/** Builds automations from work orders using registry templates. */
export function buildAutomationsFromWorkOrders(
  workOrders: EngineeringWorkOrder[],
  templates?: AutomationTemplate[]
): EngineeringAutomation[] {
  const registry = templates ?? automationRegistry.list();
  const automations: EngineeringAutomation[] = [];

  for (const workOrder of workOrders) {
    const matched = registry.filter((t) => t.workOrderCodes.includes(workOrder.code));
    for (const template of matched) {
      automations.push(buildAutomationFromWorkOrder(template, workOrder));
    }
  }

  return automations;
}

export const automationBuilder = {
  build: buildAutomationFromWorkOrder,
  buildFromWorkOrders: buildAutomationsFromWorkOrders,
};
