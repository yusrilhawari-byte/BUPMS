import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import {
  DEFAULT_ALERT_THRESHOLDS,
  SLA_TARGET_HOURS,
} from "@/features/engineering-monitoring/constants/monitoring-config";
import type { DelayAnalysis, DelayEntry } from "@/features/engineering-monitoring/types/monitoring.types";
import { hoursBetween, roundTo } from "@/features/engineering-monitoring/shared/validation.helper";

/** Resolves delay reason for an instance. */
function resolveDelayReason(
  report: ExecutionRuntimeReport,
  instanceId: string
): string {
  const instance = report.runtimeInstances.find((i) => i.id === instanceId);
  if (!instance) return "Unknown";

  if (instance.blockedBy.length > 0) {
    return `Dependency blocked: ${instance.blockedBy.join(", ")}`;
  }
  if (instance.state === ExecutionState.BLOCKED) return "Instance blocked";
  if (instance.retryCount > 0) return `Retry in progress (attempt ${instance.retryCount})`;

  const sync = report.synchronizationStatus.find(
    (s) => s.runtimeInstanceId === instanceId
  );
  if (sync && sync.status !== "CONSISTENT") {
    return `Sync ${sync.status.toLowerCase()}`;
  }

  return "Queue wait time exceeded SLA target";
}

/** Analyzes delays from runtime report. */
export function analyzeDelays(report: ExecutionRuntimeReport): DelayAnalysis {
  const delays: DelayEntry[] = [];
  const now = new Date().toISOString();

  for (const instance of report.runtimeInstances) {
    if (instance.state === ExecutionState.COMPLETED) continue;

    const scheduledAt =
      (instance.metadata?.scheduledAt as string) ?? report.timestamp;
    const elapsedHours = hoursBetween(scheduledAt, now);
    const slaTarget = SLA_TARGET_HOURS[instance.queueBucket];
    const estimatedDelayHours = Math.max(0, elapsedHours - slaTarget);

    if (estimatedDelayHours >= DEFAULT_ALERT_THRESHOLDS.delayHours) {
      delays.push({
        runtimeInstanceId: instance.id,
        automationCode: instance.automationCode,
        queueBucket: instance.queueBucket,
        scheduledAt,
        estimatedDelayHours: roundTo(estimatedDelayHours),
        reason: resolveDelayReason(report, instance.id),
      });
    }
  }

  const delayHours = delays.map((d) => d.estimatedDelayHours);

  return {
    totalDelayed: delays.length,
    averageDelayHours:
      delayHours.length > 0
        ? roundTo(delayHours.reduce((s, h) => s + h, 0) / delayHours.length)
        : 0,
    maxDelayHours: delayHours.length > 0 ? Math.max(...delayHours) : 0,
    delays: delays.sort((a, b) => b.estimatedDelayHours - a.estimatedDelayHours),
  };
}

export const delayAnalyzer = {
  analyze: analyzeDelays,
};
