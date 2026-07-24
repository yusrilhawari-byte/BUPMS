import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { QueueBucket } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Queue bucket priority scores. */
export const QUEUE_BUCKET_SCORE: Record<QueueBucket, number> = {
  IMMEDIATE: 100,
  TODAY: 85,
  SHIFT: 70,
  PLANNED: 50,
  SHUTDOWN: 90,
  DEFERRED: 20,
};

/** Queue bucket labels. */
export const QUEUE_BUCKET_LABELS: Record<QueueBucket, string> = {
  IMMEDIATE: "Immediate",
  TODAY: "Today",
  SHIFT: "Shift",
  PLANNED: "Planned",
  SHUTDOWN: "Shutdown",
  DEFERRED: "Deferred",
};

/** Default retry configuration. */
export const DEFAULT_MAX_RETRY_ATTEMPTS = 3;
export const DEFAULT_RETRY_BACKOFF_HOURS = 2;
export const DEFAULT_SYNC_INTERVAL_HOURS = 1;

/** Maximum summary lines. */
export const MAX_RUNTIME_SUMMARY_LINES = 6;

/** Terminal states — no further transitions allowed. */
export const TERMINAL_STATES: ExecutionState[] = [
  ExecutionState.COMPLETED,
  ExecutionState.CANCELLED,
];

/** Default state machine transition rules. */
export const DEFAULT_STATE_TRANSITIONS: {
  from: ExecutionState;
  to: ExecutionState;
  trigger: string;
}[] = [
  { from: ExecutionState.CREATED, to: ExecutionState.QUEUED, trigger: "enqueue" },
  { from: ExecutionState.QUEUED, to: ExecutionState.ASSIGNED, trigger: "assign" },
  { from: ExecutionState.QUEUED, to: ExecutionState.BLOCKED, trigger: "block" },
  { from: ExecutionState.QUEUED, to: ExecutionState.CANCELLED, trigger: "cancel" },
  { from: ExecutionState.ASSIGNED, to: ExecutionState.ACCEPTED, trigger: "accept" },
  { from: ExecutionState.ASSIGNED, to: ExecutionState.QUEUED, trigger: "reassign" },
  { from: ExecutionState.ACCEPTED, to: ExecutionState.RUNNING, trigger: "start" },
  { from: ExecutionState.ACCEPTED, to: ExecutionState.BLOCKED, trigger: "block" },
  { from: ExecutionState.RUNNING, to: ExecutionState.PAUSED, trigger: "pause" },
  { from: ExecutionState.RUNNING, to: ExecutionState.COMPLETED, trigger: "complete" },
  { from: ExecutionState.RUNNING, to: ExecutionState.FAILED, trigger: "fail" },
  { from: ExecutionState.RUNNING, to: ExecutionState.BLOCKED, trigger: "block" },
  { from: ExecutionState.PAUSED, to: ExecutionState.RUNNING, trigger: "resume" },
  { from: ExecutionState.PAUSED, to: ExecutionState.CANCELLED, trigger: "cancel" },
  { from: ExecutionState.BLOCKED, to: ExecutionState.QUEUED, trigger: "unblock" },
  { from: ExecutionState.BLOCKED, to: ExecutionState.RUNNING, trigger: "resume" },
  { from: ExecutionState.FAILED, to: ExecutionState.RETRYING, trigger: "retry" },
  { from: ExecutionState.FAILED, to: ExecutionState.REOPENED, trigger: "reopen" },
  { from: ExecutionState.FAILED, to: ExecutionState.CANCELLED, trigger: "cancel" },
  { from: ExecutionState.RETRYING, to: ExecutionState.QUEUED, trigger: "requeue" },
  { from: ExecutionState.RETRYING, to: ExecutionState.RUNNING, trigger: "restart" },
  { from: ExecutionState.REOPENED, to: ExecutionState.QUEUED, trigger: "requeue" },
];

/** Health thresholds. */
export const HEALTH_THRESHOLDS = {
  degradedFailureRate: 0.1,
  criticalFailureRate: 0.25,
  degradedBlockedRate: 0.15,
  criticalBlockedRate: 0.3,
} as const;
