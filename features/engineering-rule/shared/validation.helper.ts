import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { PerformanceSnapshot } from "@/features/engineering-performance/types/performance.types";

export { createValidator, type ValidationResult };

/** Validates PerformanceSnapshot input for rule evaluation. */
export function validateSnapshotInput(snapshot: PerformanceSnapshot): ValidationResult {
  if (!snapshot) {
    return { valid: false, errors: [{ field: "snapshot", message: "Snapshot is required." }] };
  }

  const errors: { field: string; message: string }[] = [];

  if (typeof snapshot.healthScore !== "number") {
    errors.push({ field: "healthScore", message: "Health score must be a number." });
  }

  if (!Array.isArray(snapshot.kpis)) {
    errors.push({ field: "kpis", message: "KPIs must be an array." });
  }

  if (!snapshot.timestamp) {
    errors.push({ field: "timestamp", message: "Timestamp is required." });
  }

  return { valid: errors.length === 0, errors };
}
