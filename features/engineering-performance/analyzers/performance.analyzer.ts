import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type {
  PerformanceInput,
  PerformanceSnapshot,
} from "@/features/engineering-performance/types/performance.types";
import { computeHealthScore } from "@/features/engineering-performance/engines/health/health.engine";
import { evaluateAllKpis } from "@/features/engineering-performance/engines/kpi/kpi.engine";
import { runDiagnosis } from "@/features/engineering-performance/engines/diagnosis/diagnosis.engine";
import { analyzeTrends } from "@/features/engineering-performance/engines/trend/trend.engine";
import { identifyOpportunities } from "@/features/engineering-performance/engines/opportunity/opportunity.engine";
import {
  scoreToOverallStatus,
  statusToRating,
  worstStatus,
} from "@/features/engineering-performance/shared/score.helper";

function extractWarnings(results: CalculationResult[]): string[] {
  return results
    .filter((r) => r.status === "WARNING" || r.status === "CRITICAL")
    .map((r) => `${r.formulaName}: ${r.interpretation}`);
}

/** Orchestrates all performance engines into a partial snapshot. */
export function analyzePerformance(input: PerformanceInput): Omit<
  PerformanceSnapshot,
  "summary" | "timestamp"
> {
  const { results, historical = [] } = input;

  const health = computeHealthScore(results);
  const kpis = evaluateAllKpis(results);
  const diagnosis = runDiagnosis(results);
  const opportunities = identifyOpportunities(results, kpis, diagnosis);
  const trend = analyzeTrends(historical);
  const warnings = extractWarnings(results);

  const overallStatus = scoreToOverallStatus(health.healthScore);
  const statuses = results.map((r) => r.status);
  const resolvedStatus = worstStatus([overallStatus, ...statuses]);

  return {
    healthScore: health.healthScore,
    healthCategory: health.healthCategory,
    overallStatus: resolvedStatus,
    overallRating: statusToRating(resolvedStatus),
    kpis,
    diagnosis,
    warnings,
    opportunities,
    trend,
    metadata: {
      resultCount: results.length,
      historicalSnapshots: historical.length,
      kpiCount: kpis.length,
      diagnosisCount: diagnosis.length,
    },
  };
}

export const performanceAnalyzer = {
  name: "performance-analyzer",
  analyze: analyzePerformance,
};
