import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";

export { createValidator, type ValidationResult };

/** Validates KnowledgeReinjectionReport input. */
export function validateKnowledgeReinjectionReportInput(
  report: KnowledgeReinjectionReport
): ValidationResult {
  if (!report) {
    return {
      valid: false,
      errors: [{ field: "report", message: "Knowledge reinjection report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.reinjectionActions)) {
    errors.push({ field: "reinjectionActions", message: "Reinjection actions must be an array." });
  }

  if (!Array.isArray(report.confidenceUpdates)) {
    errors.push({ field: "confidenceUpdates", message: "Confidence updates must be an array." });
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
