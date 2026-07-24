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

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Maps recommendation priority to decision priority. */
export function mapRecommendationPriority(
  priority: string
): import("@/features/engineering-decision/types/decision.types").DecisionPriority {
  const map: Record<string, import("@/features/engineering-decision/types/decision.types").DecisionPriority> = {
    CRITICAL: "CRITICAL",
    HIGH: "HIGH",
    MEDIUM: "MEDIUM",
    LOW: "LOW",
  };
  return map[priority] ?? "MEDIUM";
}

/** Maps action plan category to decision urgency. */
export function mapActionPlanToUrgency(
  category: string
): import("@/features/engineering-decision/types/decision.types").DecisionUrgency {
  const map: Record<string, import("@/features/engineering-decision/types/decision.types").DecisionUrgency> = {
    IMMEDIATE: "IMMEDIATE",
    TODAY: "TODAY",
    THIS_WEEK: "THIS_WEEK",
    PLANNED: "PLANNED",
    MONITOR: "DEFERRED",
  };
  return map[category] ?? "PLANNED";
}
