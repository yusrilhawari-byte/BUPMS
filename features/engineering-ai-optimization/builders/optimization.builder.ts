import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import {
  ENTERPRISE_SCORE_WEIGHTS,
  OPTIMIZATION_READINESS_THRESHOLDS,
} from "@/features/engineering-ai-optimization/constants/optimization-config";
import { optimizeAllConfidence } from "@/features/engineering-ai-optimization/confidence/confidence-optimizer.engine";
import { optimizeAllDecisions } from "@/features/engineering-ai-optimization/decision/decision-optimizer.engine";
import { optimizeAllPredictions } from "@/features/engineering-ai-optimization/prediction/prediction-optimizer.engine";
import { optimizeAllPriorities } from "@/features/engineering-ai-optimization/priority/priority-optimizer.engine";
import { optimizeAllRecommendations } from "@/features/engineering-ai-optimization/recommendation/recommendation-optimizer.engine";
import { optimizeAllResources } from "@/features/engineering-ai-optimization/resource/resource-optimizer.engine";
import { optimizeAllRisks } from "@/features/engineering-ai-optimization/risk/risk-optimizer.engine";
import { optimizationRegistry } from "@/features/engineering-ai-optimization/registry/optimization-registry";
import { generateAllStrategies } from "@/features/engineering-ai-optimization/strategy/optimization-strategy.builder";
import type {
  OptimizationMetrics,
  OptimizationSnapshot,
  OptimizationTemplate,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { optimizeAllWeights } from "@/features/engineering-ai-optimization/weights/weight-optimizer.engine";
import { clamp, roundTo } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Computes optimization rate for a collection with delta/improvement fields. */
function computeOptimizationRate<T>(
  items: T[],
  hasChange: (item: T) => boolean
): number {
  if (items.length === 0) return 0;
  return roundTo(items.filter(hasChange).length / items.length);
}

/** Computes enterprise optimization score from snapshot components. */
export function calculateEnterpriseOptimizationScore(
  snapshot: Omit<OptimizationSnapshot, "enterpriseOptimizationScore" | "optimizationMetrics">
): number {
  const recRate = computeOptimizationRate(
    snapshot.optimizedRecommendations,
    (r) => r.optimizedRank !== r.previousRank || r.optimizedConfidence !== r.previousConfidence
  );
  const predRate = computeOptimizationRate(
    snapshot.optimizedPredictions,
    (p) => p.optimizedConfidence !== p.previousConfidence
  );
  const decRate = computeOptimizationRate(
    snapshot.optimizedDecisions,
    (d) =>
      d.optimizedConfidence !== d.previousConfidence ||
      d.optimizedPriority !== d.previousPriority
  );
  const priRate = computeOptimizationRate(
    snapshot.optimizedPriorities,
    (p) => p.optimizedPriority !== p.previousPriority
  );
  const weightRate = computeOptimizationRate(
    snapshot.optimizedWeights,
    (w) => w.optimizedWeight !== w.previousWeight
  );
  const confRate = computeOptimizationRate(
    snapshot.optimizedConfidence,
    (c) => c.optimizedConfidence !== c.baseConfidence
  );
  const resourceGain =
    snapshot.resourceOptimization.length > 0
      ? roundTo(
          snapshot.resourceOptimization.reduce(
            (s, r) => s + Math.abs(r.optimizedAllocation - r.currentAllocation),
            0
          ) / snapshot.resourceOptimization.length
        )
      : 0;
  const riskReduction =
    snapshot.riskOptimization.length > 0
      ? roundTo(
          snapshot.riskOptimization.reduce(
            (s, r) => s + (r.previousRiskScore - r.optimizedRiskScore),
            0
          ) / snapshot.riskOptimization.length
        )
      : 0;

  const score = clamp(
    Math.round(
      recRate * 100 * ENTERPRISE_SCORE_WEIGHTS.recommendation +
        predRate * 100 * ENTERPRISE_SCORE_WEIGHTS.prediction +
        decRate * 100 * ENTERPRISE_SCORE_WEIGHTS.decision +
        priRate * 100 * ENTERPRISE_SCORE_WEIGHTS.priority +
        weightRate * 100 * ENTERPRISE_SCORE_WEIGHTS.weight +
        confRate * 100 * ENTERPRISE_SCORE_WEIGHTS.confidence +
        resourceGain * ENTERPRISE_SCORE_WEIGHTS.resource +
        riskReduction * ENTERPRISE_SCORE_WEIGHTS.risk
    ),
    0,
    100
  );

  return score;
}

/** Computes optimization metrics from snapshot. */
export function computeOptimizationMetrics(
  report: AdaptiveIntelligenceReport,
  snapshot: Omit<OptimizationSnapshot, "optimizationMetrics" | "enterpriseOptimizationScore">
): OptimizationMetrics {
  const totalOptimizationsApplied =
    snapshot.optimizedRecommendations.length +
    snapshot.optimizedPredictions.length +
    snapshot.optimizedDecisions.length +
    snapshot.optimizedPriorities.length +
    snapshot.optimizedWeights.length +
    snapshot.optimizedConfidence.length +
    snapshot.resourceOptimization.length +
    snapshot.riskOptimization.length +
    snapshot.optimizationStrategies.length;

  const readiness =
    report.learningMetrics.adaptiveReadiness >= OPTIMIZATION_READINESS_THRESHOLDS.ready
      ? 1
      : report.learningMetrics.adaptiveReadiness >= OPTIMIZATION_READINESS_THRESHOLDS.partial
        ? 0.6
        : 0.3;

  const enterpriseScore = calculateEnterpriseOptimizationScore(snapshot);

  return {
    overallOptimizationScore: enterpriseScore,
    recommendationOptimizationRate: computeOptimizationRate(
      snapshot.optimizedRecommendations,
      (r) => r.optimizationDelta !== 0
    ),
    predictionOptimizationRate: computeOptimizationRate(
      snapshot.optimizedPredictions,
      (p) => p.optimizationDelta !== 0
    ),
    decisionOptimizationRate: computeOptimizationRate(
      snapshot.optimizedDecisions,
      (d) => d.optimizedConfidence !== d.previousConfidence
    ),
    weightOptimizationRate: computeOptimizationRate(
      snapshot.optimizedWeights,
      (w) => w.optimizedWeight !== w.previousWeight
    ),
    confidenceOptimizationRate: computeOptimizationRate(
      snapshot.optimizedConfidence,
      (c) => c.optimizedConfidence !== c.baseConfidence
    ),
    resourceEfficiencyGain: roundTo(
      snapshot.resourceOptimization.reduce((s, r) => s + r.utilizationScore, 0) /
        Math.max(snapshot.resourceOptimization.length, 1) *
        readiness *
        0.01
    ),
    riskReductionRate: roundTo(
      snapshot.riskOptimization.reduce(
        (s, r) => s + (r.previousRiskScore - r.optimizedRiskScore) / 100,
        0
      ) / Math.max(snapshot.riskOptimization.length, 1)
    ),
    totalOptimizationsApplied,
  };
}

/** Builds a complete optimization snapshot from adaptive intelligence report. */
export function buildOptimizationSnapshot(
  report: AdaptiveIntelligenceReport,
  templates?: OptimizationTemplate[]
): OptimizationSnapshot {
  const registry = templates ?? optimizationRegistry.list();

  const optimizationStrategies = generateAllStrategies(report, registry);
  const optimizedRecommendations = optimizeAllRecommendations(report, registry);
  const optimizedPredictions = optimizeAllPredictions(report, registry);
  const optimizedDecisions = optimizeAllDecisions(report, registry);
  const optimizedPriorities = optimizeAllPriorities(report, registry);
  const optimizedWeights = optimizeAllWeights(report, registry);
  const optimizedConfidence = optimizeAllConfidence(report, registry);
  const resourceOptimization = optimizeAllResources(report, registry);
  const riskOptimization = optimizeAllRisks(report, registry);

  const partialSnapshot = {
    optimizationStrategies,
    optimizedRecommendations,
    optimizedPredictions,
    optimizedDecisions,
    optimizedPriorities,
    optimizedWeights,
    optimizedConfidence,
    resourceOptimization,
    riskOptimization,
  };

  const optimizationMetrics = computeOptimizationMetrics(report, partialSnapshot);
  const enterpriseOptimizationScore = optimizationMetrics.overallOptimizationScore;

  return {
    ...partialSnapshot,
    optimizationMetrics,
    enterpriseOptimizationScore,
  };
}

export const optimizationBuilder = {
  build: buildOptimizationSnapshot,
  computeMetrics: computeOptimizationMetrics,
  calculateScore: calculateEnterpriseOptimizationScore,
};
