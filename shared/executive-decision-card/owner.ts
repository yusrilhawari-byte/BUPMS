/**
 * Owner and action window — consumes existing assignments only.
 * No new owner logic.
 */

import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";

export function consumeRecommendedOwner(
  operationalPriority: OperationalPriorityResult,
  engineeringOpportunity: EngineeringOpportunityResult
): string | null {
  if (operationalPriority.topPriority?.owner) {
    return operationalPriority.topPriority.owner;
  }
  if (operationalPriority.todayActions[0]?.owner) {
    return operationalPriority.todayActions[0].owner;
  }
  if (engineeringOpportunity.topOpportunity?.owner) {
    return engineeringOpportunity.topOpportunity.owner;
  }
  return operationalPriority.ownerAssignments[0]?.owner ?? null;
}

export function consumeActionWindow(
  operationalPriority: OperationalPriorityResult,
  engineeringOpportunity: EngineeringOpportunityResult
): string | null {
  if (operationalPriority.topPriority?.targetWindow) {
    return operationalPriority.topPriority.targetWindow;
  }
  if (operationalPriority.todayActions[0]?.targetWindow) {
    return operationalPriority.todayActions[0].targetWindow;
  }
  if (engineeringOpportunity.topOpportunity?.executionWindow) {
    return engineeringOpportunity.topOpportunity.executionWindow;
  }
  return null;
}

export function consumeRecommendedTodayAction(
  operationalPriority: OperationalPriorityResult,
  engineeringOpportunity: EngineeringOpportunityResult
): string | null {
  const immediate = operationalPriority.priorityQueue.find(
    (i) => i.category === "immediate"
  );
  if (immediate?.recommendedAction) return immediate.recommendedAction;
  if (operationalPriority.todayActions[0]?.recommendedAction) {
    return operationalPriority.todayActions[0].recommendedAction;
  }
  if (operationalPriority.topPriority?.recommendedAction) {
    return operationalPriority.topPriority.recommendedAction;
  }
  if (engineeringOpportunity.topOpportunity?.recommendedAction) {
    return engineeringOpportunity.topOpportunity.recommendedAction;
  }
  return null;
}
