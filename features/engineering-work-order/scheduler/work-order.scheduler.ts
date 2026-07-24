import type { EngineeringDecision } from "@/features/engineering-decision/types/decision.types";
import type {
  EngineeringWorkOrder,
  ExecutionCategory,
} from "@/features/engineering-work-order/types/work-order.types";
import {
  EXECUTION_CATEGORY_SCORE,
  WORK_ORDER_PRIORITY_WEIGHT,
} from "@/features/engineering-work-order/constants/work-order-config";

/** Computes queue score for scheduling. */
export function computeQueueScore(workOrder: EngineeringWorkOrder): number {
  const priorityScore = WORK_ORDER_PRIORITY_WEIGHT[workOrder.priority];
  const categoryScore = EXECUTION_CATEGORY_SCORE[workOrder.executionCategory];

  return Math.round((priorityScore * 0.6 + categoryScore * 0.4) * 100) / 100;
}

/** Builds execution queue sorted by queue score descending. */
export function buildExecutionQueue(workOrders: EngineeringWorkOrder[]): EngineeringWorkOrder[] {
  return [...workOrders]
    .sort((a, b) => computeQueueScore(b) - computeQueueScore(a))
    .map((wo, index) => ({
      ...wo,
      queuePosition: index + 1,
    }));
}

/** Groups shutdown work orders by linked decision window. */
export function groupShutdownWorkOrders(
  workOrders: EngineeringWorkOrder[]
): Map<string, EngineeringWorkOrder[]> {
  const shutdown = workOrders.filter((wo) => wo.shutdownRequired);
  const groups = new Map<string, EngineeringWorkOrder[]>();

  for (const wo of shutdown) {
    const key = wo.metadata?.implementationWindow as string ?? "planned-outage";
    const group = groups.get(key) ?? [];
    group.push(wo);
    groups.set(key, group);
  }

  return groups;
}

/** Maps decision urgency to execution category. */
export function mapDecisionToExecutionCategory(
  decision: EngineeringDecision
): ExecutionCategory {
  if (decision.shutdownRequired && decision.priority === "CRITICAL") return "SHUTDOWN";
  if (decision.priority === "CRITICAL" || decision.urgency === "IMMEDIATE") return "CRITICAL";
  if (decision.shutdownRequired) return "SHUTDOWN";
  if (decision.urgency === "DEFERRED" || decision.urgency === "ACCEPTED_RISK") return "DEFERRED";
  if (decision.urgency === "PLANNED" || decision.urgency === "THIS_WEEK") return "PLANNED";
  return "ROUTINE";
}

/** Filters work orders by execution category. */
export function filterByExecutionCategory(
  workOrders: EngineeringWorkOrder[],
  category: ExecutionCategory
): EngineeringWorkOrder[] {
  return workOrders.filter((wo) => wo.executionCategory === category);
}

export const workOrderScheduler = {
  score: computeQueueScore,
  queue: buildExecutionQueue,
  groupShutdown: groupShutdownWorkOrders,
  mapCategory: mapDecisionToExecutionCategory,
  filterByCategory: filterByExecutionCategory,
};
