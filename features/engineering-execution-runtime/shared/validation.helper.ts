import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { AutomationReport } from "@/features/engineering-automation/types/automation.types";

export { createValidator, type ValidationResult };

/** Validates AutomationReport input. */
export function validateAutomationReportInput(report: AutomationReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Automation report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.automations)) {
    errors.push({ field: "automations", message: "Automations must be an array." });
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
