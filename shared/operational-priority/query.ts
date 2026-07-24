/**
 * Operational Priority query API.
 */

import { runOperationalPriority } from "./priority-engine";
import type {
  OperationalPriorityInput,
  OperationalPriorityResult,
  OperationalQueueItem,
  OwnerAssignment,
} from "./types";

let lastResult: OperationalPriorityResult | null = null;

export function runOperationalPriorityQuery(
  input: OperationalPriorityInput
): OperationalPriorityResult {
  const result = runOperationalPriority(input);
  lastResult = result;
  return result;
}

function requireResult(
  result?: OperationalPriorityResult
): OperationalPriorityResult {
  const r = result ?? lastResult;
  if (!r) {
    throw new Error(
      "No operational priority result available. Call runOperationalPriority() first."
    );
  }
  return r;
}

export function getTopPriority(
  result?: OperationalPriorityResult
): OperationalQueueItem | null {
  return requireResult(result).topPriority;
}

export function getPriorityQueue(
  result?: OperationalPriorityResult
): OperationalQueueItem[] {
  return requireResult(result).priorityQueue;
}

export function getImmediateActions(
  result?: OperationalPriorityResult
): OperationalQueueItem[] {
  const r = requireResult(result);
  return r.priorityQueue.filter((i) => i.category === "immediate");
}

export function getTodayActions(
  result?: OperationalPriorityResult
): OperationalQueueItem[] {
  return requireResult(result).todayActions;
}

export function getMaintenanceActions(
  result?: OperationalPriorityResult
): OperationalQueueItem[] {
  return requireResult(result).maintenanceActions;
}

export function getOwnerAssignments(
  result?: OperationalPriorityResult
): OwnerAssignment[] {
  return requireResult(result).ownerAssignments;
}

export { runOperationalPriority };
