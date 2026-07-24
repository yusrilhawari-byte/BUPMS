import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import type {
  OptimizationTemplate,
  OptimizedPrediction,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp, roundTo } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Optimizes a single prediction from adaptive learning. */
export function optimizePrediction(
  template: OptimizationTemplate,
  report: AdaptiveIntelligenceReport,
  learning: AdaptiveIntelligenceReport["predictionLearning"][0]
): OptimizedPrediction {
  const readinessBoost = report.learningMetrics.adaptiveReadiness / 100;
  const optimizationDelta = roundTo(
    learning.learningDelta * template.optimizationFactor * (1 + readinessBoost)
  );

  const optimizedConfidence = clamp(
    Math.round(learning.adaptiveConfidence + optimizationDelta * 10),
    0,
    100
  );
  const optimizedProbability = clamp(
    roundTo(learning.adaptiveProbability + optimizationDelta * 0.05, 3),
    0,
    1
  );
  const reliabilityScore = clamp(
    Math.round(learning.reliabilityScore + optimizationDelta * 5),
    0,
    100
  );
  const accuracyScore = clamp(
    Math.round(learning.accuracyScore + optimizationDelta * 6),
    0,
    100
  );

  return {
    id: generateId(),
    predictionCode: learning.predictionCode,
    previousConfidence: learning.adaptiveConfidence,
    optimizedConfidence,
    optimizedProbability,
    reliabilityScore,
    accuracyScore,
    optimizationDelta,
    optimizationReason: `${template.title}: reliability ${reliabilityScore}, accuracy ${accuracyScore}`,
  };
}

/** Optimizes all predictions from adaptive intelligence report. */
export function optimizeAllPredictions(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): OptimizedPrediction[] {
  const predTemplates = templates.filter((t) => t.category === "PREDICTION");
  const defaultTemplate = predTemplates[0];

  return report.predictionLearning.map((learning) =>
    optimizePrediction(defaultTemplate ?? templates[0], report, learning)
  );
}

export const predictionOptimizer = {
  optimize: optimizePrediction,
  optimizeAll: optimizeAllPredictions,
};
