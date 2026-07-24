import type { DependencyGraph } from "@/features/engineering-automation/types/automation.types";
import type {
  ExecutionRuntimeInstance,
  SynchronizationRecord,
  SynchronizationStatus,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Determines sync status for a runtime instance. */
function resolveSyncStatus(
  instance: ExecutionRuntimeInstance,
  dependencyGraph: DependencyGraph,
  automationIdToInstanceId: Map<string, string>
): SynchronizationStatus {
  const hasBlockingDeps = instance.blockedBy.length > 0;
  const node = dependencyGraph.nodes.find((n) => n.automationCode === instance.automationCode);

  if (hasBlockingDeps || instance.state === ExecutionState.BLOCKED) {
    return "CONFLICT";
  }

  if (node && node.dependencies.length > 0) {
    const unresolvedDeps = node.dependencies.filter((depId) => {
      const depInstanceId = automationIdToInstanceId.get(depId) ?? depId;
      return depInstanceId !== instance.id;
    });
    if (unresolvedDeps.length > 0) return "PENDING_SYNC";
  }

  if (
    instance.state === ExecutionState.RUNNING ||
    instance.state === ExecutionState.ACCEPTED
  ) {
    return "CONSISTENT";
  }

  if (
    instance.state === ExecutionState.FAILED ||
    instance.state === ExecutionState.RETRYING
  ) {
    return "STALE";
  }

  return "CONSISTENT";
}

/** Builds pending changes list for sync record. */
function buildPendingChanges(
  instance: ExecutionRuntimeInstance,
  status: SynchronizationStatus
): string[] {
  const changes: string[] = [];

  if (status === "PENDING_SYNC") {
    changes.push(`Awaiting dependency resolution for ${instance.automationCode}`);
  }
  if (status === "CONFLICT") {
    changes.push(`Blocked by: ${instance.blockedBy.join(", ") || "dependency conflict"}`);
  }
  if (status === "STALE") {
    changes.push(`Instance in ${instance.state} requires synchronization`);
  }
  if (instance.state === ExecutionState.QUEUED && instance.assignedTo) {
    changes.push("Assignment pending acceptance sync");
  }

  return changes;
}

/** Builds synchronization record for a runtime instance. */
export function buildSynchronizationRecord(
  instance: ExecutionRuntimeInstance,
  dependencyGraph: DependencyGraph,
  automationIdToInstanceId: Map<string, string>
): SynchronizationRecord {
  const status = resolveSyncStatus(instance, dependencyGraph, automationIdToInstanceId);
  const pendingChanges = buildPendingChanges(instance, status);

  return {
    runtimeInstanceId: instance.id,
    automationCode: instance.automationCode,
    status,
    lastSyncedAt: new Date().toISOString(),
    pendingChanges,
    conflictReason:
      status === "CONFLICT"
        ? `Blocked by dependencies: ${instance.blockedBy.join(", ") || "unresolved"}`
        : undefined,
  };
}

/** Builds synchronization records for all instances. */
export function buildSynchronizationRecords(
  instances: ExecutionRuntimeInstance[],
  dependencyGraph: DependencyGraph
): SynchronizationRecord[] {
  const automationIdToInstanceId = new Map<string, string>();
  const instanceIdToState = new Map<string, ExecutionState>();

  for (const instance of instances) {
    automationIdToInstanceId.set(instance.automationId, instance.id);
    instanceIdToState.set(instance.id, instance.state);
  }

  return instances.map((instance) => {
    const node = dependencyGraph.nodes.find(
      (n) => n.automationCode === instance.automationCode
    );

    const unresolvedDeps = (node?.dependencies ?? []).filter((depAutomationId) => {
      const depInstanceId = automationIdToInstanceId.get(depAutomationId);
      if (!depInstanceId) return true;
      const depState = instanceIdToState.get(depInstanceId);
      return depState !== ExecutionState.COMPLETED;
    });

    const blockedBy = unresolvedDeps
      .map((depId) => {
        const depInstance = instances.find((i) => i.automationId === depId);
        return depInstance?.automationCode;
      })
      .filter((code): code is string => !!code);

    const instanceWithDeps = { ...instance, blockedBy };
    return buildSynchronizationRecord(
      instanceWithDeps,
      dependencyGraph,
      automationIdToInstanceId
    );
  });
}

/** Checks overall runtime consistency. */
export function isRuntimeConsistent(records: SynchronizationRecord[]): boolean {
  return records.every((r) => r.status === "CONSISTENT");
}

/** Counts records by sync status. */
export function countBySyncStatus(
  records: SynchronizationRecord[]
): Record<SynchronizationStatus, number> {
  const counts: Record<SynchronizationStatus, number> = {
    CONSISTENT: 0,
    PENDING_SYNC: 0,
    CONFLICT: 0,
    STALE: 0,
  };

  for (const record of records) {
    counts[record.status]++;
  }

  return counts;
}

export const synchronizationEngine = {
  build: buildSynchronizationRecord,
  buildAll: buildSynchronizationRecords,
  isConsistent: isRuntimeConsistent,
  countByStatus: countBySyncStatus,
};
