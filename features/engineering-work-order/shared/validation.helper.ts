import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { DecisionReport } from "@/features/engineering-decision/types/decision.types";

export { createValidator, type ValidationResult };

/** Validates DecisionReport input. */
export function validateDecisionReportInput(report: DecisionReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Decision report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.decisions)) {
    errors.push({ field: "decisions", message: "Decisions must be an array." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Formats hours into human-readable duration. */
export function formatDuration(hours: number): string {
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  if (hours < 8) return `${hours} hours`;
  if (hours < 24) return `${Math.round(hours / 8)} shift(s)`;
  return `${Math.round(hours / 24)} day(s)`;
}

/** Formats downtime hours. */
export function formatDowntime(hours: number): string {
  if (hours <= 0) return "No downtime";
  if (hours < 8) return `${hours}h downtime`;
  if (hours < 24) return `${hours}h (~${Math.round(hours / 8)} shift)`;
  return `${Math.round(hours / 24)} day(s) downtime`;
}
