import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type {
  PerformanceInput,
  PerformanceSnapshot,
} from "@/features/engineering-performance/types/performance.types";
import { analyzePerformance } from "@/features/engineering-performance/analyzers/performance.analyzer";
import { buildSummary } from "@/features/engineering-performance/builders/summary.builder";

/** Builds a complete PerformanceSnapshot from CalculationResult input. */
export function buildPerformanceSnapshot(input: PerformanceInput): PerformanceSnapshot {
  const analysis = analyzePerformance(input);

  const snapshot: PerformanceSnapshot = {
    ...analysis,
    summary: buildSummary(analysis),
    timestamp: new Date().toISOString(),
  };

  return snapshot;
}

/** Builds snapshot from a flat array of CalculationResult. */
export function buildSnapshotFromResults(
  results: CalculationResult[],
  historical?: CalculationResult[][]
): PerformanceSnapshot {
  return buildPerformanceSnapshot({ results, historical });
}
