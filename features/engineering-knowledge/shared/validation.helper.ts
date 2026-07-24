import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { RecommendationReport } from "@/features/engineering-recommendation/types/recommendation.types";

export { createValidator, type ValidationResult };

/** Validates RecommendationReport input. */
export function validateRecommendationReportInput(
  report: RecommendationReport
): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Recommendation report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.recommendations)) {
    errors.push({ field: "recommendations", message: "Recommendations must be an array." });
  }

  return { valid: errors.length === 0, errors };
}

/** Deduplicates knowledge articles by code. */
export function deduplicateByCode<T extends { code: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.code)) return false;
    seen.add(item.code);
    return true;
  });
}
