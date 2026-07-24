/**
 * Urgency interpretation — registry driven, consumes priority outputs.
 */

import { resolveUrgency } from "./registry";
import type { OperationalPriorityResult } from "../operational-priority";
import type { NormalizedSituationContext, UrgencyLevel } from "./types";

export function determineUrgency(
  context: NormalizedSituationContext,
  operationalPriority: OperationalPriorityResult
): { urgency: UrgencyLevel; ruleId: string } {
  const top = operationalPriority.topPriority;
  return resolveUrgency(
    context.operationalStatus,
    top?.priority ?? null,
    top?.category ?? null
  );
}

export function buildTodayFocus(
  executiveCard: import("../executive-decision-card").ExecutiveDecisionCard,
  operationalPriority: OperationalPriorityResult
): string | null {
  return (
    executiveCard.recommendedTodayAction ??
    operationalPriority.todayActions[0]?.recommendedAction ??
    operationalPriority.topPriority?.recommendedAction ??
    null
  );
}

export function buildShiftFocus(
  operationalPriority: OperationalPriorityResult,
  situation: import("./types").OverallSituation
): string | null {
  if (situation === "Emergency" || situation === "Critical") {
    const immediate = operationalPriority.priorityQueue.find(
      (i) => i.category === "immediate"
    );
    return immediate?.recommendedAction ?? operationalPriority.topPriority?.recommendedAction ?? null;
  }

  const nextShift = operationalPriority.nextShiftActions[0];
  if (nextShift) return nextShift.recommendedAction;

  return operationalPriority.topPriority?.recommendedAction ?? null;
}
