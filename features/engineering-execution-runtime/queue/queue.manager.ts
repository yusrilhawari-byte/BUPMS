import type {
  AutomationExecutionQueueEntry,
  AutomationScheduleWindow,
  EngineeringAutomation,
} from "@/features/engineering-automation/types/automation.types";
import { QUEUE_BUCKET_SCORE } from "@/features/engineering-execution-runtime/constants/execution-runtime-config";
import type {
  QueueBucket,
  RuntimeExecutionQueueEntry,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { ExecutionState } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Maps automation schedule window to runtime queue bucket. */
export function mapScheduleToQueueBucket(
  scheduleWindow: AutomationScheduleWindow,
  priority: string
): QueueBucket {
  if (scheduleWindow === "TODAY" && priority === "CRITICAL") return "IMMEDIATE";
  if (scheduleWindow === "TODAY") return "TODAY";
  if (scheduleWindow === "TOMORROW") return "SHIFT";
  if (scheduleWindow === "THIS_WEEK") return "PLANNED";
  if (scheduleWindow === "PLANNED_OUTAGE") return "PLANNED";
  if (scheduleWindow === "SHUTDOWN") return "SHUTDOWN";
  return priority === "LOW" ? "DEFERRED" : "PLANNED";
}

/** Computes queue priority score. */
export function computeQueuePriorityScore(
  bucket: QueueBucket,
  automationPriorityScore: number
): number {
  return QUEUE_BUCKET_SCORE[bucket] + automationPriorityScore;
}

/** Groups automations by queue bucket. */
export function groupByQueueBucket(
  automations: EngineeringAutomation[]
): Record<QueueBucket, EngineeringAutomation[]> {
  const groups: Record<QueueBucket, EngineeringAutomation[]> = {
    IMMEDIATE: [],
    TODAY: [],
    SHIFT: [],
    PLANNED: [],
    SHUTDOWN: [],
    DEFERRED: [],
  };

  for (const automation of automations) {
    const bucket = mapScheduleToQueueBucket(automation.scheduleWindow, automation.priority);
    groups[bucket].push(automation);
  }

  return groups;
}

/** Builds runtime execution queue from instances. */
export function buildRuntimeQueue(
  entries: {
    runtimeInstanceId: string;
    automationCode: string;
    workOrderCode: string;
    queueBucket: QueueBucket;
    priorityScore: number;
    state: ExecutionState;
  }[]
): RuntimeExecutionQueueEntry[] {
  return [...entries]
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .map((entry, index) => ({
      position: index + 1,
      runtimeInstanceId: entry.runtimeInstanceId,
      automationCode: entry.automationCode,
      workOrderCode: entry.workOrderCode,
      queueBucket: entry.queueBucket,
      priorityScore: entry.priorityScore,
      state: entry.state,
    }));
}

/** Resolves queue bucket from automation execution queue entry. */
export function resolveBucketFromQueueEntry(
  entry: AutomationExecutionQueueEntry,
  automation: EngineeringAutomation | undefined
): QueueBucket {
  if (!automation) return "PLANNED";
  return mapScheduleToQueueBucket(entry.scheduleWindow, automation.priority);
}

export const queueManager = {
  mapBucket: mapScheduleToQueueBucket,
  computeScore: computeQueuePriorityScore,
  groupByBucket: groupByQueueBucket,
  buildQueue: buildRuntimeQueue,
  resolveBucket: resolveBucketFromQueueEntry,
};
