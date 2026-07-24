import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { MAX_OPTIMIZATION_SUMMARY_LINES } from "@/features/engineering-ai-optimization/constants/optimization-config";
import { buildOptimizationSnapshot } from "@/features/engineering-ai-optimization/builders/optimization.builder";
import type {
  EngineeringOptimizationReport,
  OptimizationSnapshot,
} from "@/features/engineering-ai-optimization/types/optimization.types";

function buildSummary(snapshot: OptimizationSnapshot): string[] {
  const summary: string[] = [];
  const metrics = snapshot.optimizationMetrics;

  if (metrics.totalOptimizationsApplied === 0) {
    summary.push("No optimizations applied — engineering optimization baseline established.");
    return summary;
  }

  summary.push(
    `Engineering optimization complete — enterprise score: ${snapshot.enterpriseOptimizationScore}, overall: ${metrics.overallOptimizationScore}.`
  );

  if (snapshot.optimizationStrategies.length > 0) {
    summary.push(
      `${snapshot.optimizationStrategies.length} optimization strateg(ies): ${snapshot.optimizationStrategies.map((s) => s.strategyType).join(", ")}`
    );
  }

  if (snapshot.optimizedRecommendations.length > 0) {
    summary.push(
      `${snapshot.optimizedRecommendations.length} recommendation(s) optimized — rate: ${Math.round(metrics.recommendationOptimizationRate * 100)}%`
    );
  }

  if (snapshot.optimizedPredictions.length > 0) {
    summary.push(
      `${snapshot.optimizedPredictions.length} prediction(s) optimized — rate: ${Math.round(metrics.predictionOptimizationRate * 100)}%`
    );
  }

  if (snapshot.resourceOptimization.length > 0) {
    summary.push(
      `Resource efficiency gain: ${metrics.resourceEfficiencyGain}, risk reduction: ${Math.round(metrics.riskReductionRate * 100)}%`
    );
  }

  const weightChanges = snapshot.optimizedWeights.filter(
    (w) => w.optimizedWeight !== w.previousWeight
  );
  if (weightChanges.length > 0) {
    summary.push(`${weightChanges.length} layer weight(s) optimized.`);
  }

  return summary.slice(0, MAX_OPTIMIZATION_SUMMARY_LINES);
}

/** Builds a full EngineeringOptimizationReport from adaptive intelligence report. */
export function buildOptimizationReport(
  report: AdaptiveIntelligenceReport
): EngineeringOptimizationReport {
  const snapshot = buildOptimizationSnapshot(report);

  return {
    optimizationStrategies: snapshot.optimizationStrategies,
    optimizedRecommendations: snapshot.optimizedRecommendations,
    optimizedPredictions: snapshot.optimizedPredictions,
    optimizedDecisions: snapshot.optimizedDecisions,
    optimizedPriorities: snapshot.optimizedPriorities,
    optimizedWeights: snapshot.optimizedWeights,
    optimizedConfidence: snapshot.optimizedConfidence,
    resourceOptimization: snapshot.resourceOptimization,
    riskOptimization: snapshot.riskOptimization,
    enterpriseOptimizationScore: snapshot.enterpriseOptimizationScore,
    optimizationMetrics: snapshot.optimizationMetrics,
    summary: buildSummary(snapshot),
    timestamp: new Date().toISOString(),
    metadata: {
      totalStrategies: snapshot.optimizationStrategies.length,
      totalRecommendations: snapshot.optimizedRecommendations.length,
      totalPredictions: snapshot.optimizedPredictions.length,
      totalDecisions: snapshot.optimizedDecisions.length,
      totalPriorities: snapshot.optimizedPriorities.length,
      totalWeightOptimizations: snapshot.optimizedWeights.length,
      totalConfidenceOptimizations: snapshot.optimizedConfidence.length,
      totalResourceOptimizations: snapshot.resourceOptimization.length,
      totalRiskOptimizations: snapshot.riskOptimization.length,
      enterpriseOptimizationScore: snapshot.enterpriseOptimizationScore,
      overallOptimizationScore: snapshot.optimizationMetrics.overallOptimizationScore,
      totalOptimizationsApplied: snapshot.optimizationMetrics.totalOptimizationsApplied,
      sourceReportTimestamp: report.timestamp,
      adaptiveReadiness: report.learningMetrics.adaptiveReadiness,
    },
  };
}

export const optimizationReportBuilder = {
  build: buildOptimizationReport,
};
