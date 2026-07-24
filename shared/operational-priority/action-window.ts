/**
 * Deterministic action window assignment.
 */

import { ACTION_WINDOW_REGISTRY } from "./registry";
import type {
  ActionWindow,
  OperationalPriorityLevel,
  OperationalQueueItem,
  OperationalRiskLevel,
} from "./types";

const DEFAULT_WINDOW: ActionWindow = "Next Shift";
const DEFAULT_DURATION = "2–4 hours";

export function assignActionWindow(
  priority: OperationalPriorityLevel,
  riskLevel: OperationalRiskLevel
): { targetWindow: ActionWindow; estimatedDuration: string } {
  const exact = ACTION_WINDOW_REGISTRY.find(
    (r) => r.priorityLevel === priority && r.riskLevel === riskLevel
  );
  if (exact) {
    return {
      targetWindow: exact.actionWindow,
      estimatedDuration: exact.estimatedDuration,
    };
  }

  const byPriority = ACTION_WINDOW_REGISTRY.find(
    (r) => r.priorityLevel === priority
  );
  if (byPriority) {
    return {
      targetWindow: byPriority.actionWindow,
      estimatedDuration: byPriority.estimatedDuration,
    };
  }

  return {
    targetWindow: DEFAULT_WINDOW,
    estimatedDuration: DEFAULT_DURATION,
  };
}

export function applyActionWindows(
  items: OperationalQueueItem[]
): OperationalQueueItem[] {
  return items.map((item) => {
    const { targetWindow, estimatedDuration } = assignActionWindow(
      item.priority,
      item.riskLevel
    );
    return {
      ...item,
      targetWindow,
      estimatedDuration: item.estimatedDuration ?? estimatedDuration,
    };
  });
}

export function getActionWindowMatrix(): typeof ACTION_WINDOW_REGISTRY {
  return ACTION_WINDOW_REGISTRY;
}
