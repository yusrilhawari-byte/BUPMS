/**
 * Action Center query API.
 */

import { runActionCenter } from "./engine";
import { buildOwnerQueue } from "./owner";
import type {
  ActionCenterInput,
  ActionCenterItem,
  ActionCenterResult,
  ActionTimelineEntry,
} from "./types";

let lastResult: ActionCenterResult | null = null;

export function runActionCenterQuery(
  input: ActionCenterInput
): ActionCenterResult {
  const result = runActionCenter(input);
  lastResult = result;
  return result;
}

function requireResult(result?: ActionCenterResult): ActionCenterResult {
  const r = result ?? lastResult;
  if (!r) {
    throw new Error(
      "No action center result available. Call runActionCenter() first."
    );
  }
  return r;
}

export function getTopActions(
  result?: ActionCenterResult
): ActionCenterItem[] {
  return requireResult(result).topActions;
}

export function getTodayActions(
  result?: ActionCenterResult
): ActionCenterItem[] {
  return requireResult(result).todayActions;
}

export function getMonitoringActions(
  result?: ActionCenterResult
): ActionCenterItem[] {
  return requireResult(result).monitoringActions;
}

export function getOwnerQueue(
  result?: ActionCenterResult
): Record<string, ActionCenterItem[]> {
  return buildOwnerQueue(requireResult(result).actionQueue);
}

export function getActionTimeline(
  result?: ActionCenterResult
): ActionTimelineEntry[] {
  return requireResult(result).actionTimeline;
}

export { runActionCenter };
