import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { RuleEvaluationReport } from "@/features/engineering-rule/types/rule.types";

export { createValidator, type ValidationResult };

/** Validates RuleEvaluationReport input. */
export function validateReportInput(report: RuleEvaluationReport): ValidationResult {
  if (!report) {
    return { valid: false, errors: [{ field: "report", message: "Report is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (!Array.isArray(report.triggeredRules)) {
    errors.push({ field: "triggeredRules", message: "Triggered rules must be an array." });
  }

  if (typeof report.totalRules !== "number") {
    errors.push({ field: "totalRules", message: "Total rules must be a number." });
  }

  return { valid: errors.length === 0, errors };
}

/** Picks the worst severity from a list. */
export function worstSeverity(
  severities: import("@/features/engineering-finding/types/finding.types").FindingSeverity[]
): import("@/features/engineering-finding/types/finding.types").FindingSeverity {
  const order: import("@/features/engineering-finding/types/finding.types").FindingSeverity[] = [
    "critical",
    "high",
    "medium",
    "low",
  ];

  for (const s of order) {
    if (severities.includes(s)) return s;
  }

  return "low";
}

/** Picks the highest priority from a list. */
export function highestPriority(
  priorities: import("@/features/engineering-finding/types/finding.types").FindingPriority[]
): import("@/features/engineering-finding/types/finding.types").FindingPriority {
  const order: import("@/features/engineering-finding/types/finding.types").FindingPriority[] = [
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

/** Computes average confidence from values. */
export function averageConfidence(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / values.length) * 100) / 100;
}

/** Computes max confidence from values. */
export function maxConfidence(values: number[]): number {
  if (values.length === 0) return 0;
  return Math.max(...values);
}
