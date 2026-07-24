import { generateId } from "@/lib/core/utils/id";
import type {
  DiagnosticEntry,
  ValidationResult,
} from "@/features/production-readiness/types/readiness.types";

/** Builds platform diagnostics from validation results. */
export function buildDiagnostics(
  validations: Record<string, ValidationResult>
): DiagnosticEntry[] {
  const diagnostics: DiagnosticEntry[] = [];

  for (const [category, result] of Object.entries(validations)) {
    for (const finding of result.findings) {
      if (finding.status === "FAIL") {
        diagnostics.push({
          id: generateId(),
          severity: "ERROR",
          category: `${category}/${finding.category}`,
          message: finding.message,
        });
      } else if (finding.status === "WARN") {
        diagnostics.push({
          id: generateId(),
          severity: "WARNING",
          category: `${category}/${finding.category}`,
          message: finding.message,
        });
      }
    }

    diagnostics.push({
      id: generateId(),
      severity: result.status === "FAIL" ? "ERROR" : result.status === "WARN" ? "WARNING" : "INFO",
      category: `${category}/summary`,
      message: `${category}: score ${result.score}% — ${result.passed} passed, ${result.failed} failed, ${result.warnings} warnings`,
    });
  }

  const errorCount = diagnostics.filter((d) => d.severity === "ERROR").length;
  const warningCount = diagnostics.filter((d) => d.severity === "WARNING").length;

  diagnostics.unshift({
    id: generateId(),
    severity: errorCount > 0 ? "ERROR" : warningCount > 0 ? "WARNING" : "INFO",
    category: "health-summary",
    message: `Platform diagnostics: ${errorCount} error(s), ${warningCount} warning(s)`,
  });

  return diagnostics;
}

export const diagnosticsBuilder = {
  build: buildDiagnostics,
};
