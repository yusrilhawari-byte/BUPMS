import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import type {
  EngineeringOptimizationReport,
  OptimizationSnapshot,
  OptimizationStrategy,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import {
  buildOptimizationSnapshot,
  calculateEnterpriseOptimizationScore,
} from "@/features/engineering-ai-optimization/builders/optimization.builder";
import { buildOptimizationReport } from "@/features/engineering-ai-optimization/builders/optimization-report.builder";
import { generateAllStrategies } from "@/features/engineering-ai-optimization/strategy/optimization-strategy.builder";
import { optimizationRegistry } from "@/features/engineering-ai-optimization/registry/optimization-registry";
import { validateAdaptiveIntelligenceReportInput } from "@/features/engineering-ai-optimization/shared/validation.helper";

/**
 * Stateless engineering optimization service — consumes AdaptiveIntelligenceReport only.
 */
export class EngineeringOptimizationService {
  buildOptimization(
    report: AdaptiveIntelligenceReport
  ): Result<OptimizationSnapshot> {
    const validation = validateAdaptiveIntelligenceReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid adaptive intelligence report.");
    }

    const snapshot = buildOptimizationSnapshot(report);
    return ok(snapshot, "Optimization snapshot built.");
  }

  buildOptimizationReport(
    report: AdaptiveIntelligenceReport
  ): Result<EngineeringOptimizationReport> {
    const validation = validateAdaptiveIntelligenceReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid adaptive intelligence report.");
    }

    const optimizationReport = buildOptimizationReport(report);
    return ok(optimizationReport, "Engineering optimization report built.");
  }

  optimize(report: AdaptiveIntelligenceReport): OptimizationSnapshot {
    return buildOptimizationSnapshot(report);
  }

  calculateOptimizationScore(report: AdaptiveIntelligenceReport): number {
    const snapshot = buildOptimizationSnapshot(report);
    return calculateEnterpriseOptimizationScore(snapshot);
  }

  generateStrategies(report: AdaptiveIntelligenceReport): OptimizationStrategy[] {
    return generateAllStrategies(report, optimizationRegistry.list());
  }

  rank<T extends { optimizationDelta?: number; effectivenessScore?: number; expectedImpact?: number }>(
    items: T[]
  ): T[] {
    return [...items].sort((a, b) => {
      const scoreA =
        a.expectedImpact ?? a.effectivenessScore ?? (a.optimizationDelta ?? 0) * 100;
      const scoreB =
        b.expectedImpact ?? b.effectivenessScore ?? (b.optimizationDelta ?? 0) * 100;
      return scoreB - scoreA;
    });
  }

  summarize(report: AdaptiveIntelligenceReport): string[] {
    const optimizationReport = buildOptimizationReport(report);
    return optimizationReport.summary;
  }
}

export const engineeringOptimizationService = new EngineeringOptimizationService();

/** Convenience: build EngineeringOptimizationReport directly from AdaptiveIntelligenceReport. */
export function buildOptimizationReportFromAdaptive(
  report: AdaptiveIntelligenceReport
): Result<EngineeringOptimizationReport> {
  return engineeringOptimizationService.buildOptimizationReport(report);
}
