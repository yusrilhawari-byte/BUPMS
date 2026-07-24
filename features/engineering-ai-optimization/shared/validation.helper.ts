import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";

export { createValidator, type ValidationResult };

/** Validates AdaptiveIntelligenceReport input. */
export function validateAdaptiveIntelligenceReportInput(
  report: AdaptiveIntelligenceReport
): ValidationResult {
  if (!report) {
    return {
      valid: false,
      errors: [{ field: "report", message: "Adaptive intelligence report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.adaptiveProfiles)) {
    errors.push({ field: "adaptiveProfiles", message: "Adaptive profiles must be an array." });
  }

  if (!Array.isArray(report.adaptiveWeights)) {
    errors.push({ field: "adaptiveWeights", message: "Adaptive weights must be an array." });
  }

  if (!report.learningMetrics) {
    errors.push({ field: "learningMetrics", message: "Learning metrics are required." });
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

/** Normalizes value to 0-100 range. */
export function normalizeTo100(value: number, max: number = 1): number {
  return Math.round(clamp(value / max, 0, 1) * 100);
}
