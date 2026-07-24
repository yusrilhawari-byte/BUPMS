import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

export { createValidator, type ValidationResult };

/** Validates ExecutionRuntimeReport input. */
export function validateExecutionRuntimeReportInput(
  report: ExecutionRuntimeReport
): ValidationResult {
  if (!report) {
    return {
      valid: false,
      errors: [{ field: "report", message: "Execution runtime report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.runtimeInstances)) {
    errors.push({ field: "runtimeInstances", message: "Runtime instances must be an array." });
  }

  if (!report.health) {
    errors.push({ field: "health", message: "Health summary is required." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Computes hours between two ISO timestamps. */
export function hoursBetween(from: string, to: string = new Date().toISOString()): number {
  const diff = new Date(to).getTime() - new Date(from).getTime();
  return Math.max(0, diff / (1000 * 60 * 60));
}

/** Rounds to specified decimal places. */
export function roundTo(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
