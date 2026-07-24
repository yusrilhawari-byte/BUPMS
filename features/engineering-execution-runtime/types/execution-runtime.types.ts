import type { Timestamp } from "@/lib/core/types/common";
import type { AssignmentRole, EscalationTier } from "@/features/engineering-automation/types/automation.types";

/** Strong execution lifecycle state enum. */
export enum ExecutionState {
  CREATED = "CREATED",
  QUEUED = "QUEUED",
  ASSIGNED = "ASSIGNED",
  ACCEPTED = "ACCEPTED",
  RUNNING = "RUNNING",
  PAUSED = "PAUSED",
  BLOCKED = "BLOCKED",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  RETRYING = "RETRYING",
  CANCELLED = "CANCELLED",
  REOPENED = "REOPENED",
}

/** Runtime execution queue bucket. */
export type QueueBucket = "IMMEDIATE" | "TODAY" | "SHIFT" | "PLANNED" | "SHUTDOWN" | "DEFERRED";

/** Assignment lifecycle status. */
export type AssignmentLifecycleStatus =
  | "PENDING"
  | "ASSIGNED"
  | "ACCEPTED"
  | "REASSIGNED"
  | "COMPLETED"
  | "DECLINED";

/** Runtime synchronization status. */
export type SynchronizationStatus = "CONSISTENT" | "PENDING_SYNC" | "CONFLICT" | "STALE";

/** Runtime health status. */
export type RuntimeHealthStatus = "HEALTHY" | "DEGRADED" | "CRITICAL" | "UNKNOWN";

/** Runtime execution instance. */
export type ExecutionRuntimeInstance = {
  id: string;
  automationId: string;
  automationCode: string;
  workOrderCode: string;
  title: string;
  state: ExecutionState;
  queueBucket: QueueBucket;
  priorityScore: number;
  assignedTo?: string;
  startedAt?: string;
  completedAt?: string;
  retryCount: number;
  blockedBy: string[];
  metadata?: Record<string, unknown>;
};

/** Runtime execution queue entry. */
export type RuntimeExecutionQueueEntry = {
  position: number;
  runtimeInstanceId: string;
  automationCode: string;
  workOrderCode: string;
  queueBucket: QueueBucket;
  priorityScore: number;
  state: ExecutionState;
};

/** Lifecycle state transition. */
export type LifecycleTransition = {
  from: ExecutionState;
  to: ExecutionState;
  trigger: string;
  timestamp: string;
};

/** Runtime lifecycle record. */
export type RuntimeLifecycle = {
  runtimeInstanceId: string;
  automationCode: string;
  currentState: ExecutionState;
  transitions: LifecycleTransition[];
  allowedTransitions: ExecutionState[];
};

/** Runtime assignment status. */
export type RuntimeAssignmentStatus = {
  assignmentId: string;
  runtimeInstanceId: string;
  automationCode: string;
  role: AssignmentRole;
  assignee: string;
  status: AssignmentLifecycleStatus;
  assignedAt: string;
  acceptedAt?: string;
  reassignedTo?: string;
};

/** Retry plan for a runtime instance. */
export type RetryPlan = {
  runtimeInstanceId: string;
  automationCode: string;
  maxAttempts: number;
  currentAttempt: number;
  backoffHours: number;
  escalationChain: EscalationTier[];
  nextRetryAt?: string;
  canRetry: boolean;
};

/** Synchronization record. */
export type SynchronizationRecord = {
  runtimeInstanceId: string;
  automationCode: string;
  status: SynchronizationStatus;
  lastSyncedAt: string;
  pendingChanges: string[];
  conflictReason?: string;
};

/** Execution history entry. */
export type ExecutionHistoryEntry = {
  id: string;
  runtimeInstanceId: string;
  automationCode: string;
  event: string;
  state: ExecutionState;
  actor: string;
  timestamp: string;
  details?: string;
};

/** Timeline entry for execution planning. */
export type TimelineEntry = {
  order: number;
  runtimeInstanceId: string;
  automationCode: string;
  title: string;
  state: ExecutionState;
  queueBucket: QueueBucket;
  scheduledAt: string;
  estimatedDuration: string;
};

/** Runtime health summary. */
export type RuntimeHealth = {
  status: RuntimeHealthStatus;
  totalInstances: number;
  running: number;
  blocked: number;
  failed: number;
  pendingSync: number;
  healthyPercentage: number;
  issues: string[];
};

/** Execution runtime report output. */
export type ExecutionRuntimeReport = {
  runtimeInstances: ExecutionRuntimeInstance[];
  executionQueue: RuntimeExecutionQueueEntry[];
  lifecycle: RuntimeLifecycle[];
  assignmentStatus: RuntimeAssignmentStatus[];
  retryPlan: RetryPlan[];
  synchronizationStatus: SynchronizationRecord[];
  executionHistory: ExecutionHistoryEntry[];
  timeline: TimelineEntry[];
  health: RuntimeHealth;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** State transition rule in registry. */
export type StateTransitionRule = {
  from: ExecutionState;
  to: ExecutionState;
  trigger: string;
};

/** Runtime template in registry. */
export type RuntimeTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  automationCodes: string[];
  defaultQueueBucket: QueueBucket;
  initialState: ExecutionState;
  maxRetryAttempts: number;
  retryBackoffHours: number;
  syncIntervalHours: number;
  allowedTransitions: StateTransitionRule[];
  tags: string[];
};
