import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { ExecutionMetrics } from "@/features/engineering-monitoring/types/monitoring.types";
import { roundTo } from "@/features/engineering-monitoring/shared/validation.helper";

/** Analyzes execution metrics from runtime report. */
export function analyzeRuntime(report: ExecutionRuntimeReport): ExecutionMetrics {
  const instances = report.runtimeInstances;
  const total = instances.length;

  if (total === 0) {
    return {
      totalExecutions: 0,
      completedCount: 0,
      failedCount: 0,
      retryCount: 0,
      averageRetryRate: 0,
      completionRate: 0,
      failureRate: 0,
      syncConflictCount: 0,
      assignmentAcceptanceRate: 0,
    };
  }

  const completedCount = instances.filter(
    (i) => i.state === ExecutionState.COMPLETED
  ).length;
  const failedCount = instances.filter(
    (i) => i.state === ExecutionState.FAILED || i.state === ExecutionState.RETRYING
  ).length;
  const retryCount = instances.reduce((sum, i) => sum + i.retryCount, 0);

  const syncConflictCount = report.synchronizationStatus.filter(
    (s) => s.status === "CONFLICT" || s.status === "STALE"
  ).length;

  const assignments = report.assignmentStatus;
  const acceptedCount = assignments.filter(
    (a) => a.status === "ACCEPTED" || a.status === "COMPLETED"
  ).length;
  const assignmentAcceptanceRate =
    assignments.length > 0 ? roundTo(acceptedCount / assignments.length) : 0;

  return {
    totalExecutions: total,
    completedCount,
    failedCount,
    retryCount,
    averageRetryRate: roundTo(retryCount / total),
    completionRate: roundTo(completedCount / total),
    failureRate: roundTo(failedCount / total),
    syncConflictCount,
    assignmentAcceptanceRate,
  };
}

/** Computes state breakdown from runtime instances. */
export function computeStateBreakdown(
  report: ExecutionRuntimeReport
): Record<string, number> {
  const breakdown: Record<string, number> = {};

  for (const instance of report.runtimeInstances) {
    const state = instance.state;
    breakdown[state] = (breakdown[state] ?? 0) + 1;
  }

  return breakdown;
}

/** Counts instances by lifecycle transition count. */
export function analyzeLifecycleComplexity(report: ExecutionRuntimeReport): {
  averageTransitions: number;
  maxTransitions: number;
} {
  const lifecycles = report.lifecycle;
  if (lifecycles.length === 0) return { averageTransitions: 0, maxTransitions: 0 };

  const counts = lifecycles.map((l) => l.transitions.length);
  return {
    averageTransitions: roundTo(
      counts.reduce((s, c) => s + c, 0) / counts.length
    ),
    maxTransitions: Math.max(...counts),
  };
}

export const runtimeAnalyzer = {
  analyze: analyzeRuntime,
  stateBreakdown: computeStateBreakdown,
  lifecycleComplexity: analyzeLifecycleComplexity,
};
