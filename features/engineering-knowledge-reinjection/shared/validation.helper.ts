import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";

export { createValidator, type ValidationResult };

/** Validates FeedbackReport input. */
export function validateFeedbackReportInput(report: FeedbackReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Feedback report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!report.learningScore) {
    errors.push({ field: "learningScore", message: "Learning score is required." });
  }

  if (!Array.isArray(report.knowledgeFeedback)) {
    errors.push({ field: "knowledgeFeedback", message: "Knowledge feedback must be an array." });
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

/** Increments a version string. */
export function incrementVersion(current: string): string {
  const match = current.match(/v?(\d+)\.(\d+)/);
  if (!match) return "v1.1";
  const major = parseInt(match[1], 10);
  const minor = parseInt(match[2], 10) + 1;
  return `v${major}.${minor}`;
}
