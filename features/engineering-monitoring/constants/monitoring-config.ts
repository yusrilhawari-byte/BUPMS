import type { QueueBucket } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** SLA target hours per queue bucket. */
export const SLA_TARGET_HOURS: Record<QueueBucket, number> = {
  IMMEDIATE: 1,
  TODAY: 8,
  SHIFT: 12,
  PLANNED: 72,
  SHUTDOWN: 168,
  DEFERRED: 336,
};

/** Default alert thresholds. */
export const DEFAULT_ALERT_THRESHOLDS = {
  failureRate: 0.1,
  blockedRate: 0.15,
  delayHours: 4,
  utilizationMin: 0.3,
} as const;

/** SLA at-risk threshold (percentage of target). */
export const SLA_AT_RISK_THRESHOLD = 0.8;

/** Bottleneck impact score weights. */
export const BOTTLENECK_IMPACT_WEIGHTS = {
  DEPENDENCY: 30,
  QUEUE: 20,
  ASSIGNMENT: 15,
  RETRY: 25,
  SYNC: 20,
} as const;

/** Utilization capacity baseline (instances). */
export const UTILIZATION_CAPACITY_BASELINE = 20;

/** Maximum summary lines. */
export const MAX_MONITORING_SUMMARY_LINES = 6;

/** Alert severity labels. */
export const ALERT_SEVERITY_LABELS = {
  INFO: "Info",
  WARNING: "Warning",
  CRITICAL: "Critical",
} as const;

/** Queue bucket labels for monitoring. */
export const MONITORING_QUEUE_LABELS: Record<QueueBucket, string> = {
  IMMEDIATE: "Immediate",
  TODAY: "Today",
  SHIFT: "Shift",
  PLANNED: "Planned",
  SHUTDOWN: "Shutdown",
  DEFERRED: "Deferred",
};

/** Health status score mapping. */
export const HEALTH_STATUS_SCORE: Record<string, number> = {
  HEALTHY: 100,
  DEGRADED: 60,
  CRITICAL: 20,
  UNKNOWN: 0,
};
