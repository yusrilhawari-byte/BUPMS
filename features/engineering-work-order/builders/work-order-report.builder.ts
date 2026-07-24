import type {
  EngineeringWorkOrder,
  WorkOrderReport,
} from "@/features/engineering-work-order/types/work-order.types";
import { MAX_WORK_ORDER_SUMMARY_LINES } from "@/features/engineering-work-order/constants/work-order-config";
import {
  buildExecutionQueue,
  filterByExecutionCategory,
} from "@/features/engineering-work-order/scheduler/work-order.scheduler";

function parseDowntimeHours(workOrder: EngineeringWorkOrder): number {
  return (workOrder.metadata?.downtimeHours as number) ?? 0;
}

function parseManhours(workOrder: EngineeringWorkOrder): number {
  return (workOrder.metadata?.manhours as number) ?? 0;
}

function buildSummary(
  workOrders: EngineeringWorkOrder[],
  totalCost: number,
  totalManhours: number
): string[] {
  const summary: string[] = [];

  if (workOrders.length === 0) {
    summary.push("No work orders generated — no decisions to process.");
    return summary;
  }

  summary.push(`${workOrders.length} work order(s) generated from decisions.`);

  const critical = workOrders.filter((wo) => wo.executionCategory === "CRITICAL");
  if (critical.length > 0) {
    summary.push(`Critical: ${critical.map((wo) => wo.title).join(", ")}`);
  }

  const shutdown = workOrders.filter((wo) => wo.shutdownRequired);
  if (shutdown.length > 0) {
    summary.push(`${shutdown.length} work order(s) require planned shutdown.`);
  }

  if (totalCost > 0) {
    summary.push(`Total estimated cost: ${totalCost.toLocaleString()}`);
  }

  summary.push(`Total manhours: ${Math.round(totalManhours).toLocaleString()}`);

  return summary.slice(0, MAX_WORK_ORDER_SUMMARY_LINES);
}

/** Builds a WorkOrderReport from work orders. */
export function buildWorkOrderReport(workOrders: EngineeringWorkOrder[]): WorkOrderReport {
  const executionQueue = buildExecutionQueue(workOrders);

  const criticalWorkOrders = filterByExecutionCategory(executionQueue, "CRITICAL");
  const plannedWorkOrders = filterByExecutionCategory(executionQueue, "PLANNED");
  const shutdownWorkOrders = executionQueue.filter((wo) => wo.shutdownRequired);

  const totalEstimatedCost = workOrders.reduce((sum, wo) => sum + wo.estimatedCost, 0);
  const totalEstimatedDowntime = workOrders.reduce((sum, wo) => sum + parseDowntimeHours(wo), 0);
  const totalManhours = workOrders.reduce((sum, wo) => sum + parseManhours(wo), 0);

  return {
    workOrders: executionQueue,
    criticalWorkOrders,
    plannedWorkOrders,
    shutdownWorkOrders,
    totalEstimatedCost,
    totalEstimatedDowntime,
    totalManhours,
    executionQueue,
    summary: buildSummary(executionQueue, totalEstimatedCost, totalManhours),
    timestamp: new Date().toISOString(),
    metadata: {
      totalWorkOrders: workOrders.length,
      shutdownCount: shutdownWorkOrders.length,
      permitRequiredCount: workOrders.filter((wo) => wo.permitRequired).length,
      lotoRequiredCount: workOrders.filter((wo) => wo.lotoRequired).length,
      categoryBreakdown: workOrders.reduce<Record<string, number>>((acc, wo) => {
        acc[wo.category] = (acc[wo.category] ?? 0) + 1;
        return acc;
      }, {}),
    },
  };
}

export const workOrderReportBuilder = {
  build: buildWorkOrderReport,
};
