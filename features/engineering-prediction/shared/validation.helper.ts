import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { KnowledgeReport } from "@/features/engineering-knowledge/types/knowledge.types";

export { createValidator, type ValidationResult };

/** Validates KnowledgeReport input. */
export function validateKnowledgeReportInput(report: KnowledgeReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Knowledge report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.knowledge)) {
    errors.push({ field: "knowledge", message: "Knowledge articles must be an array." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Normalizes a value to 0–100 scale. */
export function normalizeTo100(value: number, max: number): number {
  if (max <= 0) return 0;
  return clamp((value / max) * 100, 0, 100);
}
