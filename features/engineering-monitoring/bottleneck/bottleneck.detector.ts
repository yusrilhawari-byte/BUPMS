import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { BOTTLENECK_IMPACT_WEIGHTS } from "@/features/engineering-monitoring/constants/monitoring-config";
import type {
  AlertSeverity,
  BottleneckAnalysis,
  BottleneckEntry,
  BottleneckType,
} from "@/features/engineering-monitoring/types/monitoring.types";

/** Resolves severity from blocked count. */
function resolveSeverity(blockedCount: number): AlertSeverity {
  if (blockedCount >= 3) return "CRITICAL";
  if (blockedCount >= 1) return "WARNING";
  return "INFO";
}

/** Detects dependency bottlenecks. */
function detectDependencyBottlenecks(
  report: ExecutionRuntimeReport
): BottleneckEntry[] {
  const entries: BottleneckEntry[] = [];

  for (const instance of report.runtimeInstances) {
    if (instance.blockedBy.length > 0) {
      entries.push({
        automationCode: instance.automationCode,
        runtimeInstanceId: instance.id,
        type: "DEPENDENCY",
        description: `Blocked by dependencies: ${instance.blockedBy.join(", ")}`,
        blockedCount: instance.blockedBy.length,
        severity: resolveSeverity(instance.blockedBy.length),
      });
    }
  }

  return entries;
}

/** Detects queue bottlenecks (high position + blocked state). */
function detectQueueBottlenecks(report: ExecutionRuntimeReport): BottleneckEntry[] {
  const entries: BottleneckEntry[] = [];
  const avgPosition =
    report.executionQueue.length > 0
      ? report.executionQueue.reduce((s, e) => s + e.position, 0) /
        report.executionQueue.length
      : 0;

  for (const entry of report.executionQueue) {
    if (entry.position > avgPosition * 1.5 && entry.state === ExecutionState.QUEUED) {
      entries.push({
        automationCode: entry.automationCode,
        runtimeInstanceId: entry.runtimeInstanceId,
        type: "QUEUE",
        description: `Queue position ${entry.position} exceeds average (${Math.round(avgPosition)})`,
        blockedCount: 1,
        severity: entry.position > avgPosition * 2 ? "CRITICAL" : "WARNING",
      });
    }
  }

  return entries;
}

/** Detects assignment bottlenecks (pending/unaccepted assignments). */
function detectAssignmentBottlenecks(
  report: ExecutionRuntimeReport
): BottleneckEntry[] {
  const entries: BottleneckEntry[] = [];
  const pendingByInstance = new Map<string, number>();

  for (const assignment of report.assignmentStatus) {
    if (assignment.status === "PENDING" || assignment.status === "ASSIGNED") {
      const count = pendingByInstance.get(assignment.runtimeInstanceId) ?? 0;
      pendingByInstance.set(assignment.runtimeInstanceId, count + 1);
    }
  }

  for (const [instanceId, count] of pendingByInstance) {
    const instance = report.runtimeInstances.find((i) => i.id === instanceId);
    if (instance) {
      entries.push({
        automationCode: instance.automationCode,
        runtimeInstanceId: instanceId,
        type: "ASSIGNMENT",
        description: `${count} assignment(s) pending acceptance`,
        blockedCount: count,
        severity: resolveSeverity(count),
      });
    }
  }

  return entries;
}

/** Detects retry and sync bottlenecks. */
function detectRetryAndSyncBottlenecks(
  report: ExecutionRuntimeReport
): BottleneckEntry[] {
  const entries: BottleneckEntry[] = [];

  for (const plan of report.retryPlan) {
    if (plan.currentAttempt > 0 && !plan.canRetry) {
      entries.push({
        automationCode: plan.automationCode,
        runtimeInstanceId: plan.runtimeInstanceId,
        type: "RETRY",
        description: `Retry exhausted (${plan.currentAttempt}/${plan.maxAttempts})`,
        blockedCount: 1,
        severity: "CRITICAL",
      });
    }
  }

  for (const sync of report.synchronizationStatus) {
    if (sync.status === "CONFLICT") {
      entries.push({
        automationCode: sync.automationCode,
        runtimeInstanceId: sync.runtimeInstanceId,
        type: "SYNC",
        description: sync.conflictReason ?? "Synchronization conflict",
        blockedCount: sync.pendingChanges.length,
        severity: "WARNING",
      });
    }
  }

  return entries;
}

/** Computes impact score from bottlenecks. */
function computeImpactScore(bottlenecks: BottleneckEntry[]): number {
  return bottlenecks.reduce((score, b) => {
    const weight = BOTTLENECK_IMPACT_WEIGHTS[b.type as BottleneckType] ?? 10;
    const severityMultiplier = b.severity === "CRITICAL" ? 2 : b.severity === "WARNING" ? 1.5 : 1;
    return score + weight * severityMultiplier * b.blockedCount;
  }, 0);
}

/** Detects all bottlenecks in runtime report. */
export function detectBottlenecks(report: ExecutionRuntimeReport): BottleneckAnalysis {
  const bottlenecks: BottleneckEntry[] = [
    ...detectDependencyBottlenecks(report),
    ...detectQueueBottlenecks(report),
    ...detectAssignmentBottlenecks(report),
    ...detectRetryAndSyncBottlenecks(report),
  ];

  const impactScore = computeImpactScore(bottlenecks);
  const primary = bottlenecks.sort((a, b) => b.blockedCount - a.blockedCount)[0];

  return {
    detected: bottlenecks.length > 0,
    bottlenecks,
    primaryBottleneck: primary?.automationCode,
    impactScore: Math.round(impactScore),
  };
}

export const bottleneckDetector = {
  detect: detectBottlenecks,
};
