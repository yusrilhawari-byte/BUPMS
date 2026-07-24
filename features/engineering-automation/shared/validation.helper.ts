import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { WorkOrderReport } from "@/features/engineering-work-order/types/work-order.types";

export { createValidator, type ValidationResult };

/** Validates WorkOrderReport input. */
export function validateWorkOrderReportInput(report: WorkOrderReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Work order report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.workOrders)) {
    errors.push({ field: "workOrders", message: "Work orders must be an array." });
  }

  if (!Array.isArray(report.executionQueue)) {
    errors.push({ field: "executionQueue", message: "Execution queue must be an array." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
