import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { QueueBucket } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import {
  SLA_AT_RISK_THRESHOLD,
  SLA_TARGET_HOURS,
} from "@/features/engineering-monitoring/constants/monitoring-config";
import type { MonitoringTemplate, SlaMetrics, SlaTarget, SlaStatus } from "@/features/engineering-monitoring/types/monitoring.types";
import { hoursBetween, roundTo } from "@/features/engineering-monitoring/shared/validation.helper";

/** Resolves SLA status from compliance percentage. */
function resolveSlaStatus(compliance: number): SlaStatus {
  if (compliance >= 1) return "MET";
  if (compliance >= SLA_AT_RISK_THRESHOLD) return "AT_RISK";
  return "BREACHED";
}

/** Computes average wait hours for a queue bucket. */
function computeAverageWaitHours(
  report: ExecutionRuntimeReport,
  bucket: QueueBucket
): number {
  const instances = report.runtimeInstances.filter((i) => i.queueBucket === bucket);
  if (instances.length === 0) return 0;

  const waits = instances.map((i) => {
    const scheduledAt = (i.metadata?.scheduledAt as string) ?? report.timestamp;
    return hoursBetween(scheduledAt);
  });

  return roundTo(waits.reduce((s, w) => s + w, 0) / waits.length);
}

/** Builds SLA target for a queue bucket. */
function buildSlaTarget(
  bucket: QueueBucket,
  actualHours: number,
  template?: MonitoringTemplate
): SlaTarget {
  const targetHours = template?.slaTargetHours ?? SLA_TARGET_HOURS[bucket];
  const compliance = targetHours > 0 ? roundTo(Math.min(1, targetHours / Math.max(actualHours, 0.01))) : 1;

  return {
    queueBucket: bucket,
    targetHours,
    actualAverageHours: actualHours,
    compliance,
    status: resolveSlaStatus(compliance),
  };
}

/** Analyzes SLA metrics from runtime report. */
export function analyzeSla(
  report: ExecutionRuntimeReport,
  templates?: MonitoringTemplate[]
): SlaMetrics {
  const buckets: QueueBucket[] = [
    "IMMEDIATE", "TODAY", "SHIFT", "PLANNED", "SHUTDOWN", "DEFERRED",
  ];

  const slaTargets: SlaTarget[] = buckets
    .filter((bucket) =>
      report.runtimeInstances.some((i) => i.queueBucket === bucket)
    )
    .map((bucket) => {
      const template = templates?.find((t) => t.applicableQueueBuckets.includes(bucket));
      const actualHours = computeAverageWaitHours(report, bucket);
      return buildSlaTarget(bucket, actualHours, template);
    });

  const metCount = slaTargets.filter((t) => t.status === "MET").length;
  const breachedCount = slaTargets.filter((t) => t.status === "BREACHED").length;
  const atRiskCount = slaTargets.filter((t) => t.status === "AT_RISK").length;

  const overallCompliance =
    slaTargets.length > 0
      ? roundTo(slaTargets.reduce((s, t) => s + t.compliance, 0) / slaTargets.length)
      : 1;

  return {
    overallCompliance,
    metCount,
    breachedCount,
    atRiskCount,
    slaTargets,
  };
}

export const slaEngine = {
  analyze: analyzeSla,
};
