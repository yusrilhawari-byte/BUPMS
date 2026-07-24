import { generateId } from "@/lib/core/utils/id";
import type {
  AutomationReport,
  EngineeringAutomation,
} from "@/features/engineering-automation/types/automation.types";
import { mapAutomationStatusToState } from "@/features/engineering-execution-runtime/state-machine/state-machine.engine";
import { mapScheduleToQueueBucket, computeQueuePriorityScore } from "@/features/engineering-execution-runtime/queue/queue.manager";
import { runtimeRegistry } from "@/features/engineering-execution-runtime/registry/runtime-registry";
import type {
  ExecutionRuntimeInstance,
  RuntimeTemplate,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Resolves blocking dependency codes for an automation. */
function resolveBlockedBy(
  automation: EngineeringAutomation,
  report: AutomationReport,
  completedAutomationIds: Set<string>
): string[] {
  const node = report.dependencyGraph.nodes.find(
    (n) => n.automationCode === automation.code
  );
  if (!node || node.dependencies.length === 0) return [];

  const blocked: string[] = [];
  for (const depAutomationId of node.dependencies) {
    const depAutomation = report.automations.find((a) => a.id === depAutomationId);
    if (depAutomation && !completedAutomationIds.has(depAutomationId)) {
      blocked.push(depAutomation.code);
    }
  }

  return blocked;
}

/** Resolves primary assignee from automation assignments. */
function resolvePrimaryAssignee(automation: EngineeringAutomation): string | undefined {
  const primary = automation.assignments.find((a) => a.isPrimary);
  return primary?.assignee ?? automation.assignments[0]?.assignee;
}

/** Builds a single runtime instance from automation and report context. */
export function buildRuntimeInstance(
  automation: EngineeringAutomation,
  report: AutomationReport,
  template: RuntimeTemplate,
  completedAutomationIds: Set<string> = new Set()
): ExecutionRuntimeInstance {
  const blockedBy = resolveBlockedBy(automation, report, completedAutomationIds);
  const hasBlocking = blockedBy.length > 0;

  const state = hasBlocking
    ? ExecutionState.BLOCKED
    : mapAutomationStatusToState(automation.status, false);

  const queueBucket =
    template.defaultQueueBucket ??
    mapScheduleToQueueBucket(automation.scheduleWindow, automation.priority);

  const queueEntry = report.executionQueue.find(
    (e) => e.automationId === automation.id
  );
  const priorityScore = queueEntry
    ? computeQueuePriorityScore(queueBucket, queueEntry.priorityScore)
    : computeQueuePriorityScore(queueBucket, 50);

  const assignedTo = resolvePrimaryAssignee(automation);
  const now = new Date().toISOString();

  return {
    id: generateId(),
    automationId: automation.id,
    automationCode: automation.code,
    workOrderCode: automation.workOrderCode,
    title: automation.title,
    state,
    queueBucket,
    priorityScore,
    assignedTo,
    startedAt:
      state === ExecutionState.RUNNING || state === ExecutionState.COMPLETED
        ? automation.scheduledAt
        : undefined,
    completedAt: state === ExecutionState.COMPLETED ? now : undefined,
    retryCount: automation.status === "FAILED" ? 1 : 0,
    blockedBy,
    metadata: {
      scheduledAt: automation.scheduledAt,
      estimatedDuration: automation.estimatedDuration,
      verificationRequired: automation.verificationRequired,
      templateCode: template.code,
      priority: automation.priority,
      scheduleWindow: automation.scheduleWindow,
    },
  };
}

/** Builds runtime instances from an automation report. */
export function buildRuntimeInstances(
  report: AutomationReport,
  templates?: RuntimeTemplate[]
): ExecutionRuntimeInstance[] {
  const registry = templates ?? runtimeRegistry.list();
  const completedIds = new Set(
    report.automations.filter((a) => a.status === "COMPLETED").map((a) => a.id)
  );

  const sortedAutomations = [...report.automations].sort((a, b) => {
    const orderA =
      report.dependencyGraph.nodes.find((n) => n.automationCode === a.code)
        ?.executionOrder ?? 999;
    const orderB =
      report.dependencyGraph.nodes.find((n) => n.automationCode === b.code)
        ?.executionOrder ?? 999;
    return orderA - orderB;
  });

  const instances: ExecutionRuntimeInstance[] = [];
  const builtCompletedIds = new Set(completedIds);

  for (const automation of sortedAutomations) {
    const template =
      registry.find((t) => t.automationCodes.includes(automation.code)) ??
      runtimeRegistry.findByAutomationCode(automation.code);

    if (!template) continue;

    const instance = buildRuntimeInstance(
      automation,
      report,
      template,
      builtCompletedIds
    );
    instances.push(instance);

    if (instance.state === ExecutionState.COMPLETED) {
      builtCompletedIds.add(automation.id);
    }
  }

  return instances;
}

export const runtimeBuilder = {
  build: buildRuntimeInstance,
  buildFromReport: buildRuntimeInstances,
};
