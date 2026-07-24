/**
 * Execution window assignment and timeline — registry driven.
 */

import { resolveExecutionWindow } from "./registry";
import type {
  ActionCenterItem,
  ActionExecutionWindow,
  ActionTimelineEntry,
  ExecutionWindow,
} from "./types";

export function applyExecutionWindows(
  items: ActionCenterItem[]
): ActionCenterItem[] {
  return items.map((item) => ({
    ...item,
    executionWindow: resolveExecutionWindow(item.actionType, item.priority),
  }));
}

export function buildExecutionWindows(
  items: ActionCenterItem[]
): ActionExecutionWindow[] {
  const windowOrder: ExecutionWindow[] = [
    "Immediate",
    "Today",
    "Next Shift",
    "This Week",
    "Shutdown",
    "Long Term",
  ];

  const groups = new Map<ExecutionWindow, ActionCenterItem[]>();
  for (const item of items) {
    const existing = groups.get(item.executionWindow) ?? [];
    existing.push(item);
    groups.set(item.executionWindow, existing);
  }

  return windowOrder
    .filter((w) => groups.has(w))
    .map((window) => {
      const actions = groups.get(window)!;
      const sorted = [...actions].sort((a, b) => b.rankScore - a.rankScore);
      return {
        window,
        actionCount: actions.length,
        topAction: sorted[0]?.title ?? null,
      };
    });
}

export function buildActionTimeline(
  items: ActionCenterItem[]
): ActionTimelineEntry[] {
  const windowOrder: ExecutionWindow[] = [
    "Immediate",
    "Today",
    "Next Shift",
    "This Week",
    "Shutdown",
    "Long Term",
  ];

  return items
    .slice(0, 20)
    .map((item) => ({
      window: item.executionWindow,
      actionTitle: item.title,
      owner: item.owner,
      actionType: item.actionType,
    }))
    .sort(
      (a, b) =>
        windowOrder.indexOf(a.window) - windowOrder.indexOf(b.window)
    );
}
