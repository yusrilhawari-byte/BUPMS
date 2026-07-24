import { generateId } from "@/lib/core/utils/id";
import type {
  ExecutionHistoryEntry,
  ExecutionRuntimeInstance,
  TimelineEntry,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Builds execution history from runtime instances. */
export function buildExecutionHistory(
  instances: ExecutionRuntimeInstance[]
): ExecutionHistoryEntry[] {
  const history: ExecutionHistoryEntry[] = [];
  const now = new Date().toISOString();

  for (const instance of instances) {
    history.push({
      id: generateId(),
      runtimeInstanceId: instance.id,
      automationCode: instance.automationCode,
      event: "RUNTIME_CREATED",
      state: ExecutionState.CREATED,
      actor: "ExecutionRuntimeEngine",
      timestamp: now,
      details: `Runtime instance created for ${instance.title}`,
    });

    if (instance.state !== ExecutionState.CREATED) {
      history.push({
        id: generateId(),
        runtimeInstanceId: instance.id,
        automationCode: instance.automationCode,
        event: "STATE_TRANSITION",
        state: instance.state,
        actor: instance.assignedTo ?? "System",
        timestamp: instance.startedAt ?? now,
        details: `Transitioned to ${instance.state}`,
      });
    }

    if (instance.blockedBy.length > 0) {
      history.push({
        id: generateId(),
        runtimeInstanceId: instance.id,
        automationCode: instance.automationCode,
        event: "BLOCKED",
        state: ExecutionState.BLOCKED,
        actor: "DependencyEngine",
        timestamp: now,
        details: `Blocked by: ${instance.blockedBy.join(", ")}`,
      });
    }

    if (instance.retryCount > 0) {
      history.push({
        id: generateId(),
        runtimeInstanceId: instance.id,
        automationCode: instance.automationCode,
        event: "RETRY_ATTEMPT",
        state: ExecutionState.RETRYING,
        actor: "RetryEngine",
        timestamp: now,
        details: `Retry attempt ${instance.retryCount}`,
      });
    }

    if (instance.state === ExecutionState.COMPLETED && instance.completedAt) {
      history.push({
        id: generateId(),
        runtimeInstanceId: instance.id,
        automationCode: instance.automationCode,
        event: "COMPLETED",
        state: ExecutionState.COMPLETED,
        actor: instance.assignedTo ?? "Operator",
        timestamp: instance.completedAt,
        details: `Execution completed for ${instance.title}`,
      });
    }
  }

  return history.sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
}

/** Builds execution timeline from instances and queue order. */
export function buildTimeline(
  instances: ExecutionRuntimeInstance[],
  queueOrder: string[]
): TimelineEntry[] {
  const instanceMap = new Map(instances.map((i) => [i.id, i]));
  const ordered = queueOrder.length > 0
    ? queueOrder.map((id) => instanceMap.get(id)).filter(Boolean) as ExecutionRuntimeInstance[]
    : instances;

  return ordered.map((instance, index) => ({
    order: index + 1,
    runtimeInstanceId: instance.id,
    automationCode: instance.automationCode,
    title: instance.title,
    state: instance.state,
    queueBucket: instance.queueBucket,
    scheduledAt: (instance.metadata?.scheduledAt as string) ?? new Date().toISOString(),
    estimatedDuration: (instance.metadata?.estimatedDuration as string) ?? "Unknown",
  }));
}

export const timelineBuilder = {
  buildHistory: buildExecutionHistory,
  buildTimeline,
};
