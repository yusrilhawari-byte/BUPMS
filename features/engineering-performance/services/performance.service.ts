import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type {
  PerformanceInput,
  PerformanceSnapshot,
  SummaryPoint,
} from "@/features/engineering-performance/types/performance.types";
import { analyzePerformance } from "@/features/engineering-performance/analyzers/performance.analyzer";
import { buildSummary, buildSummaryFromComponents } from "@/features/engineering-performance/builders/summary.builder";
import { buildPerformanceSnapshot } from "@/features/engineering-performance/snapshot/snapshot.builder";
import { performanceRegistry } from "@/features/engineering-performance/registry/performance-registry";
import {
  validateCalculationResults,
  validatePerformanceInput,
} from "@/features/engineering-performance/shared/validation.helper";

/**
 * Stateless performance service — consumes CalculationResult only.
 */
export class PerformanceService {
  buildSnapshot(input: PerformanceInput): Result<PerformanceSnapshot> {
    const inputValidation = validatePerformanceInput(input.results);
    if (!inputValidation.valid) {
      return fail(validationToDomainError(inputValidation), "Invalid performance input.");
    }

    const resultsValidation = validateCalculationResults(input.results);
    if (!resultsValidation.valid) {
      return fail(validationToDomainError(resultsValidation), "Invalid calculation results.");
    }

    const snapshot = buildPerformanceSnapshot(input);
    return ok(snapshot, "Performance snapshot built successfully.");
  }

  evaluate(input: PerformanceInput): Result<Omit<PerformanceSnapshot, "summary" | "timestamp">> {
    const inputValidation = validatePerformanceInput(input.results);
    if (!inputValidation.valid) {
      return fail(validationToDomainError(inputValidation), "Invalid performance input.");
    }

    const analysis = analyzePerformance(input);
    return ok(analysis, "Performance evaluation complete.");
  }

  summarize(snapshot: PerformanceSnapshot): SummaryPoint[] {
    return buildSummary(snapshot);
  }

  summarizeFromResults(results: CalculationResult[]): Result<SummaryPoint[]> {
    const evaluation = this.evaluate({ results });
    if (!evaluation.success) {
      return fail(evaluation.error, evaluation.message);
    }

    const summary = buildSummaryFromComponents({
      diagnosis: evaluation.data.diagnosis,
      kpis: evaluation.data.kpis,
      opportunities: evaluation.data.opportunities,
      warnings: evaluation.data.warnings,
      healthScore: evaluation.data.healthScore,
      healthCategory: evaluation.data.healthCategory,
    });

    return ok(summary, "Summary generated.");
  }

  listRegisteredEngines(): ReturnType<typeof performanceRegistry.listEngines> {
    return performanceRegistry.listEngines();
  }
}

export const performanceService = new PerformanceService();

/** Convenience function to build a performance snapshot. */
export function buildSnapshot(
  results: CalculationResult[],
  historical?: CalculationResult[][]
): Result<PerformanceSnapshot> {
  return performanceService.buildSnapshot({ results, historical });
}
