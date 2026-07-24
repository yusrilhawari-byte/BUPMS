import type { AutomationReport } from "@/features/engineering-automation/types/automation.types";
import {
  HEALTH_THRESHOLDS,
  MAX_RUNTIME_SUMMARY_LINES,
  QUEUE_BUCKET_LABELS,
} from "@/features/engineering-execution-runtime/constants/execution-runtime-config";
import { buildAllAssignmentStatuses } from "@/features/engineering-execution-runtime/assignment/assignment-lifecycle.engine";
import { buildExecutionHistory, buildTimeline } from "@/features/engineering-execution-runtime/history/timeline.builder";
import { buildRuntimeQueue } from "@/features/engineering-execution-runtime/queue/queue.manager";
import { buildRetryPlans } from "@/features/engineering-execution-runtime/retry/retry.engine";
import { runtimeRegistry } from "@/features/engineering-execution-runtime/registry/runtime-registry";
import { buildLifecycles } from "@/features/engineering-execution-runtime/state-machine/state-machine.engine";
import { buildSynchronizationRecords } from "@/features/engineering-execution-runtime/sync/synchronization.engine";
import type {
  ExecutionRuntimeInstance,
  ExecutionRuntimeReport,
  RuntimeHealth,
  RuntimeHealthStatus,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

function buildHealth(
  instances: ExecutionRuntimeInstance[],
  pendingSyncCount: number
): RuntimeHealth {
  const total = instances.length;
  if (total === 0) {
    return {
      status: "UNKNOWN",
      totalInstances: 0,
      running: 0,
      blocked: 0,
      failed: 0,
      pendingSync: 0,
      healthyPercentage: 0,
      issues: ["No runtime instances"],
    };
  }

  const running = instances.filter((i) => i.state === ExecutionState.RUNNING).length;
  const blocked = instances.filter((i) => i.state === ExecutionState.BLOCKED).length;
  const failed = instances.filter(
    (i) => i.state === ExecutionState.FAILED || i.state === ExecutionState.RETRYING
  ).length;

  const failureRate = failed / total;
  const blockedRate = blocked / total;
  const healthyCount = instances.filter(
    (i) =>
      i.state === ExecutionState.RUNNING ||
      i.state === ExecutionState.COMPLETED ||
      i.state === ExecutionState.QUEUED ||
      i.state === ExecutionState.ASSIGNED ||
      i.state === ExecutionState.ACCEPTED
  ).length;
  const healthyPercentage = Math.round((healthyCount / total) * 100);

  const issues: string[] = [];
  let status: RuntimeHealthStatus = "HEALTHY";

  if (failureRate >= HEALTH_THRESHOLDS.criticalFailureRate) {
    status = "CRITICAL";
    issues.push(`${failed} instance(s) in failed/retrying state`);
  } else if (
    failureRate >= HEALTH_THRESHOLDS.degradedFailureRate ||
    blockedRate >= HEALTH_THRESHOLDS.degradedBlockedRate
  ) {
    status = "DEGRADED";
    if (failed > 0) issues.push(`${failed} failed instance(s)`);
    if (blocked > 0) issues.push(`${blocked} blocked instance(s)`);
  }

  if (blockedRate >= HEALTH_THRESHOLDS.criticalBlockedRate) {
    status = "CRITICAL";
    issues.push(`Critical blocked rate: ${Math.round(blockedRate * 100)}%`);
  }

  if (pendingSyncCount > 0) {
    if (status === "HEALTHY") status = "DEGRADED";
    issues.push(`${pendingSyncCount} instance(s) pending synchronization`);
  }

  return {
    status,
    totalInstances: total,
    running,
    blocked,
    failed,
    pendingSync: pendingSyncCount,
    healthyPercentage,
    issues,
  };
}

function buildSummary(
  instances: ExecutionRuntimeInstance[],
  health: RuntimeHealth
): string[] {
  const summary: string[] = [];

  if (instances.length === 0) {
    summary.push("No runtime instances — no automations to execute.");
    return summary;
  }

  summary.push(`${instances.length} runtime instance(s) created from automations.`);
  summary.push(`Health: ${health.status} (${health.healthyPercentage}% healthy)`);

  const immediate = instances.filter((i) => i.queueBucket === "IMMEDIATE");
  if (immediate.length > 0) {
    summary.push(`Immediate: ${immediate.map((i) => i.title).join(", ")}`);
  }

  if (health.blocked > 0) {
    summary.push(`${health.blocked} instance(s) blocked by dependencies.`);
  }

  const bucketCounts = instances.reduce<Record<string, number>>((acc, i) => {
    acc[i.queueBucket] = (acc[i.queueBucket] ?? 0) + 1;
    return acc;
  }, {});
  const bucketSummary = Object.entries(bucketCounts)
    .map(([b, c]) => `${QUEUE_BUCKET_LABELS[b as keyof typeof QUEUE_BUCKET_LABELS]}: ${c}`)
    .join(", ");
  summary.push(`Queue: ${bucketSummary}`);

  return summary.slice(0, MAX_RUNTIME_SUMMARY_LINES);
}

/** Builds a full ExecutionRuntimeReport from instances and automation report. */
export function buildExecutionRuntimeReport(
  instances: ExecutionRuntimeInstance[],
  report: AutomationReport
): ExecutionRuntimeReport {
  const executionQueue = buildRuntimeQueue(
    instances.map((i) => ({
      runtimeInstanceId: i.id,
      automationCode: i.automationCode,
      workOrderCode: i.workOrderCode,
      queueBucket: i.queueBucket,
      priorityScore: i.priorityScore,
      state: i.state,
    }))
  );

  const lifecycle = buildLifecycles(
    instances.map((i) => ({
      id: i.id,
      automationCode: i.automationCode,
      state: i.state,
    }))
  );

  const assignmentStatus = buildAllAssignmentStatuses(
    instances.map((instance) => {
      const automation = report.automations.find((a) => a.id === instance.automationId);
      return {
        runtimeInstanceId: instance.id,
        automationCode: instance.automationCode,
        assignments: automation?.assignments ?? [],
        automationStatus: automation?.status ?? "PENDING",
      };
    })
  );

  const escalationMap = new Map(
    report.escalations.map((e) => [e.automationId, e])
  );

  const retryPlan = buildRetryPlans(
    instances.map((instance) => {
      const template =
        runtimeRegistry.findByAutomationCode(instance.automationCode) ??
        runtimeRegistry.list()[0];
      return {
        runtimeInstanceId: instance.id,
        automationCode: instance.automationCode,
        template: template!,
        escalation: escalationMap.get(instance.automationId),
        retryCount: instance.retryCount,
      };
    }).filter((p) => p.template)
  );

  const synchronizationStatus = buildSynchronizationRecords(
    instances,
    report.dependencyGraph
  );

  const pendingSyncCount = synchronizationStatus.filter(
    (s) => s.status === "PENDING_SYNC" || s.status === "CONFLICT"
  ).length;

  const executionHistory = buildExecutionHistory(instances);
  const timeline = buildTimeline(
    instances,
    executionQueue.map((e) => e.runtimeInstanceId)
  );

  const health = buildHealth(instances, pendingSyncCount);

  return {
    runtimeInstances: instances,
    executionQueue,
    lifecycle,
    assignmentStatus,
    retryPlan,
    synchronizationStatus,
    executionHistory,
    timeline,
    health,
    summary: buildSummary(instances, health),
    timestamp: new Date().toISOString(),
    metadata: {
      totalInstances: instances.length,
      immediateCount: instances.filter((i) => i.queueBucket === "IMMEDIATE").length,
      shutdownCount: instances.filter((i) => i.queueBucket === "SHUTDOWN").length,
      blockedCount: instances.filter((i) => i.state === ExecutionState.BLOCKED).length,
      runningCount: instances.filter((i) => i.state === ExecutionState.RUNNING).length,
      completedCount: instances.filter((i) => i.state === ExecutionState.COMPLETED).length,
      assignmentCount: assignmentStatus.length,
      historyEventCount: executionHistory.length,
      queueBreakdown: instances.reduce<Record<string, number>>((acc, i) => {
        acc[i.queueBucket] = (acc[i.queueBucket] ?? 0) + 1;
        return acc;
      }, {}),
      sourceAutomationCount: report.automations.length,
    },
  };
}

export const runtimeReportBuilder = {
  build: buildExecutionRuntimeReport,
};
