import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import type {
  OptimizationTemplate,
  OptimizedRecommendation,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp, roundTo } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Optimizes a single recommendation from adaptive learning. */
export function optimizeRecommendation(
  template: OptimizationTemplate,
  report: AdaptiveIntelligenceReport,
  learning: AdaptiveIntelligenceReport["recommendationLearning"][0]
): OptimizedRecommendation {
  const readinessBoost = report.learningMetrics.adaptiveReadiness / 100;
  const optimizationDelta = roundTo(
    learning.learningDelta * template.optimizationFactor * (1 + readinessBoost)
  );

  const optimizedRank = Math.max(1, learning.adaptiveRank + Math.round(optimizationDelta * -0.4));
  const optimizedConfidence = clamp(
    Math.round(learning.adaptiveConfidence + optimizationDelta * 8),
    0,
    100
  );

  return {
    id: generateId(),
    recommendationCode: learning.recommendationCode,
    previousRank: learning.adaptiveRank,
    optimizedRank,
    previousConfidence: learning.adaptiveConfidence,
    optimizedConfidence,
    effectivenessScore: learning.effectivenessScore,
    optimizationDelta,
    optimizationReason: `${template.title}: readiness ${report.learningMetrics.adaptiveReadiness}%, delta ${optimizationDelta}`,
  };
}

/** Optimizes all recommendations from adaptive intelligence report. */
export function optimizeAllRecommendations(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): OptimizedRecommendation[] {
  const recTemplates = templates.filter((t) => t.category === "RECOMMENDATION");
  const defaultTemplate = recTemplates[0];

  return report.recommendationLearning.map((learning) =>
    optimizeRecommendation(defaultTemplate ?? templates[0], report, learning)
  );
}

export const recommendationOptimizer = {
  optimize: optimizeRecommendation,
  optimizeAll: optimizeAllRecommendations,
};
