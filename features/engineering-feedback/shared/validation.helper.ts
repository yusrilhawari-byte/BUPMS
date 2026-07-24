import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";

export { createValidator, type ValidationResult };

/** Validates VerificationReport input. */
export function validateVerificationReportInput(report: VerificationReport): ValidationResult {
  if (!report) {
    return {
      valid: false,
      errors: [{ field: "report", message: "Verification report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.verifications)) {
    errors.push({ field: "verifications", message: "Verifications must be an array." });
  }

  if (typeof report.overallScore !== "number") {
    errors.push({ field: "overallScore", message: "Overall score is required." });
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
