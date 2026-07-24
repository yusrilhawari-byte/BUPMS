import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { RuntimeHealthMetrics } from "@/features/engineering-monitoring/types/monitoring.types";
import { computeStateBreakdown } from "@/features/engineering-monitoring/analyzers/runtime.analyzer";

/** Builds runtime health metrics from execution runtime report. */
export function analyzeExecutionHealth(
  report: ExecutionRuntimeReport
): RuntimeHealthMetrics {
  const health = report.health;
  const instances = report.runtimeInstances;

  const completed = instances.filter(
    (i) => i.state === ExecutionState.COMPLETED
  ).length;

  return {
    status: health.status,
    totalInstances: health.totalInstances,
    running: health.running,
    blocked: health.blocked,
    failed: health.failed,
    completed,
    healthyPercentage: health.healthyPercentage,
    stateBreakdown: computeStateBreakdown(report),
    issues: health.issues,
  };
}

/** Computes health score from metrics (0-100). */
export function computeHealthScore(metrics: RuntimeHealthMetrics): number {
  if (metrics.totalInstances === 0) return 0;

  const baseScore = metrics.healthyPercentage;
  const issuePenalty = metrics.issues.length * 5;

  return Math.max(0, Math.min(100, baseScore - issuePenalty));
}

/** Determines if health requires immediate attention. */
export function requiresAttention(metrics: RuntimeHealthMetrics): boolean {
  return (
    metrics.status === "CRITICAL" ||
    metrics.status === "DEGRADED" ||
    metrics.failed > 0 ||
    metrics.blocked > metrics.totalInstances * 0.2
  );
}

export const executionHealthEngine = {
  analyze: analyzeExecutionHealth,
  computeScore: computeHealthScore,
  requiresAttention,
};
