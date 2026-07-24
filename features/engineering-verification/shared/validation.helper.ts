import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";

export { createValidator, type ValidationResult };

/** Validates MonitoringReport input. */
export function validateMonitoringReportInput(report: MonitoringReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Monitoring report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!report.runtimeHealth) {
    errors.push({ field: "runtimeHealth", message: "Runtime health metrics are required." });
  }

  if (!Array.isArray(report.alerts)) {
    errors.push({ field: "alerts", message: "Alerts must be an array." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Rounds to specified decimal places. */
export function roundTo(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/** Maps numeric score to 0-100 range. */
export function normalizeScore(value: number, max: number = 1): number {
  return Math.round(clamp(value / max, 0, 1) * 100);
}
