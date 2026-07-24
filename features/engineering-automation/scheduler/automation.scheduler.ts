import type { EngineeringWorkOrder } from "@/features/engineering-work-order/types/work-order.types";
import type { AutomationScheduleWindow } from "@/features/engineering-automation/types/automation.types";
import { SCHEDULE_WINDOW_SCORE } from "@/features/engineering-automation/constants/automation-config";

/** Maps work order to automation schedule window. */
export function mapWorkOrderToScheduleWindow(
  workOrder: EngineeringWorkOrder
): AutomationScheduleWindow {
  if (workOrder.executionCategory === "CRITICAL" && workOrder.shutdownRequired) {
    return "SHUTDOWN";
  }

  if (workOrder.shutdownRequired && workOrder.executionCategory !== "CRITICAL") {
    return "PLANNED_OUTAGE";
  }

  if (workOrder.executionCategory === "CRITICAL") {
    return "TODAY";
  }

  const urgency = workOrder.metadata?.decisionUrgency as string | undefined;
  if (urgency === "IMMEDIATE" || urgency === "TODAY") {
    return "TODAY";
  }

  if (urgency === "THIS_WEEK" || workOrder.executionCategory === "PLANNED") {
    return workOrder.priority === "HIGH" ? "TOMORROW" : "THIS_WEEK";
  }

  if (workOrder.executionCategory === "SHUTDOWN") {
    return "SHUTDOWN";
  }

  return workOrder.priority === "HIGH" ? "TOMORROW" : "THIS_WEEK";
}

/** Computes scheduled timestamp label from window. */
export function computeScheduledAt(window: AutomationScheduleWindow): string {
  const now = new Date();
  switch (window) {
    case "TODAY":
      return now.toISOString();
    case "TOMORROW": {
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString();
    }
    case "THIS_WEEK": {
      const weekEnd = new Date(now);
      weekEnd.setDate(weekEnd.getDate() + (7 - weekEnd.getDay()));
      return weekEnd.toISOString();
    }
    case "PLANNED_OUTAGE":
    case "SHUTDOWN":
      return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
    default:
      return now.toISOString();
  }
}

/** Computes queue score from schedule window and priority weight. */
export function computeAutomationQueueScore(
  window: AutomationScheduleWindow,
  priorityWeight: number
): number {
  return SCHEDULE_WINDOW_SCORE[window] + priorityWeight;
}

/** Groups work orders by schedule window. */
export function groupByScheduleWindow(
  workOrders: EngineeringWorkOrder[]
): Record<AutomationScheduleWindow, EngineeringWorkOrder[]> {
  const groups: Record<AutomationScheduleWindow, EngineeringWorkOrder[]> = {
    TODAY: [],
    TOMORROW: [],
    THIS_WEEK: [],
    PLANNED_OUTAGE: [],
    SHUTDOWN: [],
  };

  for (const wo of workOrders) {
    const window = mapWorkOrderToScheduleWindow(wo);
    groups[window].push(wo);
  }

  return groups;
}

export const automationScheduler = {
  mapWindow: mapWorkOrderToScheduleWindow,
  computeScheduledAt,
  computeQueueScore: computeAutomationQueueScore,
  groupByWindow: groupByScheduleWindow,
};
