import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { FindingReport } from "@/features/engineering-finding/types/finding.types";

export { createValidator, type ValidationResult };

/** Validates FindingReport input. */
export function validateFindingReportInput(report: FindingReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Finding report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.findings)) {
    errors.push({ field: "findings", message: "Findings must be an array." });
  }

  return { valid: errors.length === 0, errors };
}

/** Picks highest priority from list. */
export function highestPriority(
  priorities: import("@/features/engineering-recommendation/types/recommendation.types").RecommendationPriority[]
): import("@/features/engineering-recommendation/types/recommendation.types").RecommendationPriority {
  const order: import("@/features/engineering-recommendation/types/recommendation.types").RecommendationPriority[] = [
    "CRITICAL",
    "HIGH",
    "MEDIUM",
    "LOW",
  ];

  for (const p of order) {
    if (priorities.includes(p)) return p;
  }

  return "LOW";
}

/** Computes average of numeric values. */
export function average(values: number[]): number {
  if (values.length === 0) return 0;
  return Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 100) / 100;
}

/** Clamps value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
