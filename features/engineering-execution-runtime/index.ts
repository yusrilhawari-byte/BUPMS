// Types
export {
  ExecutionState,
} from "@/features/engineering-execution-runtime/types";

export type {
  QueueBucket,
  AssignmentLifecycleStatus,
  SynchronizationStatus,
  RuntimeHealthStatus,
  ExecutionRuntimeInstance,
  RuntimeExecutionQueueEntry,
  LifecycleTransition,
  RuntimeLifecycle,
  RuntimeAssignmentStatus,
  RetryPlan,
  SynchronizationRecord,
  ExecutionHistoryEntry,
  TimelineEntry,
  RuntimeHealth,
  ExecutionRuntimeReport,
  StateTransitionRule,
  RuntimeTemplate,
} from "@/features/engineering-execution-runtime/types";

// Constants
export {
  QUEUE_BUCKET_SCORE,
  QUEUE_BUCKET_LABELS,
  DEFAULT_MAX_RETRY_ATTEMPTS,
  DEFAULT_RETRY_BACKOFF_HOURS,
  DEFAULT_SYNC_INTERVAL_HOURS,
  MAX_RUNTIME_SUMMARY_LINES,
  TERMINAL_STATES,
  DEFAULT_STATE_TRANSITIONS,
  HEALTH_THRESHOLDS,
} from "@/features/engineering-execution-runtime/constants";

// Shared
export {
  validateAutomationReportInput,
  clamp,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-execution-runtime/shared";

// State Machine
export {
  getAllowedTransitions,
  canTransition,
  resolveTransitionTrigger,
  createLifecycle,
  applyTransition,
  mapAutomationStatusToState,
  buildLifecycles,
  stateMachineEngine,
} from "@/features/engineering-execution-runtime/state-machine/state-machine.engine";

// Queue Manager
export {
  mapScheduleToQueueBucket,
  computeQueuePriorityScore,
  groupByQueueBucket,
  buildRuntimeQueue,
  resolveBucketFromQueueEntry,
  queueManager,
} from "@/features/engineering-execution-runtime/queue/queue.manager";

// Assignment Lifecycle
export {
  buildAssignmentStatuses,
  buildAllAssignmentStatuses,
  reassignAssignment,
  acceptAssignment,
  groupByAssignmentStatus,
  assignmentLifecycleEngine,
} from "@/features/engineering-execution-runtime/assignment/assignment-lifecycle.engine";

// Retry
export {
  buildRetryPlan,
  buildRetryPlans,
  getNextEscalationInChain,
  shouldRetry,
  retryEngine,
} from "@/features/engineering-execution-runtime/retry/retry.engine";

// Synchronization
export {
  buildSynchronizationRecord,
  buildSynchronizationRecords,
  isRuntimeConsistent,
  countBySyncStatus,
  synchronizationEngine,
} from "@/features/engineering-execution-runtime/sync/synchronization.engine";

// History & Timeline
export {
  buildExecutionHistory,
  buildTimeline,
  timelineBuilder,
} from "@/features/engineering-execution-runtime/history/timeline.builder";

// Builders
export {
  buildRuntimeInstance,
  buildRuntimeInstances,
  runtimeBuilder,
} from "@/features/engineering-execution-runtime/builders/runtime.builder";

export {
  buildExecutionRuntimeReport,
  runtimeReportBuilder,
} from "@/features/engineering-execution-runtime/builders/runtime-report.builder";

// Registry
export {
  RuntimeRegistry,
  runtimeRegistry,
} from "@/features/engineering-execution-runtime/registry/runtime-registry";

export { SEED_RUNTIME_TEMPLATES } from "@/features/engineering-execution-runtime/registry/seed-runtime";

// Services
export {
  ExecutionRuntimeService,
  executionRuntimeService,
  buildExecutionRuntimeReportFromAutomation,
} from "@/features/engineering-execution-runtime/services/execution-runtime.service";
