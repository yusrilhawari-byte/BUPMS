import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { DecisionReport } from "@/features/engineering-decision/types/decision.types";
import type {
  EngineeringWorkOrder,
  WorkOrderReport,
} from "@/features/engineering-work-order/types/work-order.types";
import { buildWorkOrdersFromDecisions } from "@/features/engineering-work-order/builders/work-order.builder";
import { buildWorkOrderReport } from "@/features/engineering-work-order/builders/work-order-report.builder";
import { buildExecutionQueue } from "@/features/engineering-work-order/scheduler/work-order.scheduler";
import { validateDecisionReportInput } from "@/features/engineering-work-order/shared/validation.helper";

/**
 * Stateless work order service — consumes DecisionReport only.
 */
export class WorkOrderService {
  buildWorkOrders(report: DecisionReport): Result<EngineeringWorkOrder[]> {
    const validation = validateDecisionReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid decision report.");
    }

    if (report.decisions.length === 0) {
      return ok([], "No decisions — no work orders generated.");
    }

    const workOrders = buildWorkOrdersFromDecisions(report.decisions);
    const queued = buildExecutionQueue(workOrders);

    return ok(queued, `${queued.length} work order(s) built.`);
  }

  buildWorkOrderReport(report: DecisionReport): Result<WorkOrderReport> {
    const workOrdersResult = this.buildWorkOrders(report);
    if (!workOrdersResult.success) {
      return fail(workOrdersResult.error, workOrdersResult.message);
    }

    const workOrderReport = buildWorkOrderReport(workOrdersResult.data);
    return ok(workOrderReport, "Work order report built.");
  }

  schedule(workOrders: EngineeringWorkOrder[]): EngineeringWorkOrder[] {
    return buildExecutionQueue(workOrders);
  }

  summarize(workOrders: EngineeringWorkOrder[]): string[] {
    const report = buildWorkOrderReport(workOrders);
    return report.summary;
  }
}

export const workOrderService = new WorkOrderService();

/** Convenience: build WorkOrderReport directly from DecisionReport. */
export function buildWorkOrderReportFromDecisions(
  report: DecisionReport
): Result<WorkOrderReport> {
  return workOrderService.buildWorkOrderReport(report);
}
