/**
 * Execution window assignment — registry driven.
 */

import { EXECUTION_WINDOW_REGISTRY } from "./registry";
import type {
  ExecutionWindow,
  OpportunityCategory,
  OpportunityItem,
} from "./types";

const DEFAULT_WINDOW: ExecutionWindow = "This Week";

export function assignExecutionWindow(
  category: OpportunityCategory,
  opportunityScore: number
): ExecutionWindow {
  const matching = EXECUTION_WINDOW_REGISTRY.filter(
    (r) => r.category === category && opportunityScore >= r.scoreMin
  ).sort((a, b) => b.scoreMin - a.scoreMin);

  if (matching.length > 0) return matching[0].executionWindow;

  const fallback = EXECUTION_WINDOW_REGISTRY.filter(
    (r) => opportunityScore >= r.scoreMin
  ).sort((a, b) => b.scoreMin - a.scoreMin);

  return fallback[0]?.executionWindow ?? DEFAULT_WINDOW;
}

export function applyExecutionWindows(
  items: OpportunityItem[]
): OpportunityItem[] {
  return items.map((item) => ({
    ...item,
    executionWindow: assignExecutionWindow(
      item.category,
      item.opportunityScore
    ),
  }));
}

export function getExecutionWindowMatrix(): typeof EXECUTION_WINDOW_REGISTRY {
  return EXECUTION_WINDOW_REGISTRY;
}
