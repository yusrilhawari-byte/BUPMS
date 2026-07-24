import type { EngineeringWorkOrder } from "@/features/engineering-work-order/types/work-order.types";
import type {
  AutomationExecutionQueueEntry,
  AutomationReport,
  EngineeringAutomation,
} from "@/features/engineering-automation/types/automation.types";
import {
  AUTOMATION_PRIORITY_WEIGHT,
  MAX_AUTOMATION_SUMMARY_LINES,
  SCHEDULE_WINDOW_LABELS,
} from "@/features/engineering-automation/constants/automation-config";
import { generateChecklists } from "@/features/engineering-automation/checklist/checklist.generator";
import { buildDependencyGraph } from "@/features/engineering-automation/dependency/dependency.engine";
import { buildEscalationPlans } from "@/features/engineering-automation/escalation/escalation.engine";
import { automationRegistry } from "@/features/engineering-automation/registry/automation-registry";
import { computeAutomationQueueScore } from "@/features/engineering-automation/scheduler/automation.scheduler";
import { buildVerificationPlans } from "@/features/engineering-automation/verification/verification.engine";

function buildExecutionQueue(
  automations: EngineeringAutomation[]
): AutomationExecutionQueueEntry[] {
  return [...automations]
    .sort((a, b) => {
      const scoreA = computeAutomationQueueScore(
        a.scheduleWindow,
        AUTOMATION_PRIORITY_WEIGHT[a.priority]
      );
      const scoreB = computeAutomationQueueScore(
        b.scheduleWindow,
        AUTOMATION_PRIORITY_WEIGHT[b.priority]
      );
      return scoreB - scoreA;
    })
    .map((automation, index) => ({
      position: index + 1,
      automationId: automation.id,
      automationCode: automation.code,
      workOrderCode: automation.workOrderCode,
      scheduleWindow: automation.scheduleWindow,
      priorityScore: computeAutomationQueueScore(
        automation.scheduleWindow,
        AUTOMATION_PRIORITY_WEIGHT[automation.priority]
      ),
    }));
}

function buildSummary(automations: EngineeringAutomation[]): string[] {
  const summary: string[] = [];

  if (automations.length === 0) {
    summary.push("No automations generated — no work orders to process.");
    return summary;
  }

  summary.push(`${automations.length} automation(s) generated from work orders.`);

  const today = automations.filter((a) => a.scheduleWindow === "TODAY");
  if (today.length > 0) {
    summary.push(`Today: ${today.map((a) => a.title).join(", ")}`);
  }

  const shutdown = automations.filter(
    (a) => a.scheduleWindow === "SHUTDOWN" || a.scheduleWindow === "PLANNED_OUTAGE"
  );
  if (shutdown.length > 0) {
    summary.push(`${shutdown.length} automation(s) scheduled for outage/shutdown.`);
  }

  const verification = automations.filter((a) => a.verificationRequired);
  summary.push(`${verification.length} automation(s) require verification.`);

  const windowCounts = automations.reduce<Record<string, number>>((acc, a) => {
    acc[a.scheduleWindow] = (acc[a.scheduleWindow] ?? 0) + 1;
    return acc;
  }, {});

  const windowSummary = Object.entries(windowCounts)
    .map(([w, c]) => `${SCHEDULE_WINDOW_LABELS[w as keyof typeof SCHEDULE_WINDOW_LABELS]}: ${c}`)
    .join(", ");
  summary.push(`Schedule: ${windowSummary}`);

  return summary.slice(0, MAX_AUTOMATION_SUMMARY_LINES);
}

function resolveAutomationPairs(
  automations: EngineeringAutomation[],
  workOrders: EngineeringWorkOrder[]
) {
  const woMap = new Map(workOrders.map((wo) => [wo.id, wo]));
  const registry = automationRegistry.list();

  return automations
    .map((automation) => {
      const workOrder = woMap.get(automation.workOrderId);
      const template =
        registry.find((t) => t.code === automation.code) ??
        registry.find((t) => t.workOrderCodes.includes(automation.workOrderCode));
      if (!workOrder || !template) return null;
      return {
        automationId: automation.id,
        automationCode: automation.code,
        template,
        workOrder,
      };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);
}

/** Builds a full AutomationReport from automations and source work orders. */
export function buildAutomationReport(
  automations: EngineeringAutomation[],
  workOrders: EngineeringWorkOrder[] = []
): AutomationReport {
  const executionQueue = buildExecutionQueue(automations);
  const dependencyGraph = buildDependencyGraph(automations);
  const allAssignments = automations.flatMap((a) => a.assignments);
  const pairs = resolveAutomationPairs(automations, workOrders);

  const checklists = generateChecklists(pairs);
  const escalations = buildEscalationPlans(pairs);
  const verificationPlan = buildVerificationPlans(pairs);

  return {
    automations,
    executionQueue,
    dependencyGraph,
    assignments: allAssignments,
    checklists,
    escalations,
    verificationPlan,
    summary: buildSummary(automations),
    timestamp: new Date().toISOString(),
    metadata: {
      totalAutomations: automations.length,
      todayCount: automations.filter((a) => a.scheduleWindow === "TODAY").length,
      shutdownCount: automations.filter((a) => a.scheduleWindow === "SHUTDOWN").length,
      outageCount: automations.filter((a) => a.scheduleWindow === "PLANNED_OUTAGE").length,
      verificationRequiredCount: automations.filter((a) => a.verificationRequired).length,
      assignmentCount: allAssignments.length,
      scheduleBreakdown: automations.reduce<Record<string, number>>((acc, a) => {
        acc[a.scheduleWindow] = (acc[a.scheduleWindow] ?? 0) + 1;
        return acc;
      }, {}),
    },
  };
}

export const automationReportBuilder = {
  build: buildAutomationReport,
};
