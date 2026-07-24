import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { QueueBucket } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { QueueMetrics } from "@/features/engineering-monitoring/types/monitoring.types";
import { roundTo } from "@/features/engineering-monitoring/shared/validation.helper";

/** Analyzes queue metrics from runtime report. */
export function analyzeQueue(report: ExecutionRuntimeReport): QueueMetrics {
  const queue = report.executionQueue;
  const instances = report.runtimeInstances;

  const bucketBreakdown: Record<QueueBucket, number> = {
    IMMEDIATE: 0,
    TODAY: 0,
    SHIFT: 0,
    PLANNED: 0,
    SHUTDOWN: 0,
    DEFERRED: 0,
  };

  for (const instance of instances) {
    bucketBreakdown[instance.queueBucket]++;
  }

  const priorityScores = queue.map((e) => e.priorityScore);
  const averagePriorityScore =
    priorityScores.length > 0
      ? roundTo(priorityScores.reduce((s, p) => s + p, 0) / priorityScores.length)
      : 0;

  const longestWaitPosition =
    queue.length > 0 ? Math.max(...queue.map((e) => e.position)) : 0;

  return {
    totalQueued: queue.length,
    immediateCount: bucketBreakdown.IMMEDIATE,
    todayCount: bucketBreakdown.TODAY,
    shiftCount: bucketBreakdown.SHIFT,
    plannedCount: bucketBreakdown.PLANNED,
    shutdownCount: bucketBreakdown.SHUTDOWN,
    deferredCount: bucketBreakdown.DEFERRED,
    averagePriorityScore,
    longestWaitPosition,
    bucketBreakdown,
  };
}

/** Identifies congested queue buckets. */
export function findCongestedBuckets(
  metrics: QueueMetrics,
  threshold: number = 3
): QueueBucket[] {
  const congested: QueueBucket[] = [];

  for (const [bucket, count] of Object.entries(metrics.bucketBreakdown)) {
    if (count >= threshold) {
      congested.push(bucket as QueueBucket);
    }
  }

  return congested;
}

export const queueAnalyzer = {
  analyze: analyzeQueue,
  findCongested: findCongestedBuckets,
};
