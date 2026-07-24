import { generateId } from "@/lib/core/utils/id";
import type {
  ValidationFinding,
  ValidationResult,
  ValidationStatus,
} from "@/features/production-readiness/types/readiness.types";

/** Creates a validation finding. */
export function createFinding(
  category: string,
  status: ValidationStatus,
  message: string,
  detail?: string
): ValidationFinding {
  return { id: generateId(), category, status, message, detail };
}

/** Builds validation result from findings. */
export function buildValidationResult(findings: ValidationFinding[]): ValidationResult {
  const passed = findings.filter((f) => f.status === "PASS").length;
  const failed = findings.filter((f) => f.status === "FAIL").length;
  const warnings = findings.filter((f) => f.status === "WARN").length;
  const total = findings.length;

  const score =
    total > 0
      ? Math.round(((passed + warnings * 0.5) / total) * 100)
      : 100;

  let status: ValidationStatus = "PASS";
  if (failed > 0) status = "FAIL";
  else if (warnings > 0) status = "WARN";

  return { status, score, findings, passed, failed, warnings, total };
}

/** Finds duplicate values in an array. */
export function findDuplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return Array.from(duplicates);
}

/** Calculates weighted overall readiness score. */
export function calculateOverallScore(scores: Record<string, number>, weights: Record<string, number>): number {
  let total = 0;
  let weightSum = 0;
  for (const [key, weight] of Object.entries(weights)) {
    if (scores[key] !== undefined) {
      total += scores[key] * weight;
      weightSum += weight;
    }
  }
  return weightSum > 0 ? Math.round(total / weightSum) : 0;
}

/** Determines release candidate status from score and validations. */
export function determineReleaseCandidate(
  overallScore: number,
  threshold: number,
  validations: ValidationResult[]
): "READY" | "NOT_READY" | "CONDITIONAL" {
  const hasFailure = validations.some((v) => v.status === "FAIL");
  if (hasFailure) return "NOT_READY";
  if (overallScore >= threshold) return "READY";
  if (overallScore >= threshold - 10) return "CONDITIONAL";
  return "NOT_READY";
}
