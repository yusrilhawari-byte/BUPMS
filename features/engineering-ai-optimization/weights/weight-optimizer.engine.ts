import { generateId } from "@/lib/core/utils/id";
import type { AdaptiveIntelligenceReport } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import {
  DEFAULT_LAYER_WEIGHTS,
  WEIGHT_OPTIMIZATION_CAP,
} from "@/features/engineering-ai-optimization/constants/optimization-config";
import type {
  OptimizationTemplate,
  OptimizedWeight,
} from "@/features/engineering-ai-optimization/types/optimization.types";
import { clamp, roundTo } from "@/features/engineering-ai-optimization/shared/validation.helper";

/** Optimizes weight for a single layer. */
export function optimizeWeight(
  layer: OptimizedWeight["layer"],
  report: AdaptiveIntelligenceReport,
  template: OptimizationTemplate
): OptimizedWeight {
  const adaptiveWeight = report.adaptiveWeights.find((w) => w.layer === layer);
  const previousWeight = adaptiveWeight?.adaptiveWeight ?? DEFAULT_LAYER_WEIGHTS[layer];

  const readinessFactor = report.learningMetrics.adaptiveReadiness / 100;
  const learningBoost = report.learningMetrics.overallLearningScore / 1000;
  const rawAdjustment = template.optimizationFactor * readinessFactor + learningBoost;
  const cappedAdjustment = clamp(rawAdjustment, -WEIGHT_OPTIMIZATION_CAP, WEIGHT_OPTIMIZATION_CAP);
  const optimizedWeight = clamp(roundTo(previousWeight + cappedAdjustment, 3), 0.05, 0.5);

  return {
    id: generateId(),
    layer,
    previousWeight,
    optimizedWeight,
    optimizationReason: `Layer ${layer}: readiness ${report.learningMetrics.adaptiveReadiness}%, adjustment ${roundTo(cappedAdjustment, 3)}`,
  };
}

/** Optimizes weights for all layers. */
export function optimizeAllWeights(
  report: AdaptiveIntelligenceReport,
  templates: OptimizationTemplate[]
): OptimizedWeight[] {
  const weightTemplate = templates.find((t) => t.category === "WEIGHT") ?? templates[0];
  const layers: OptimizedWeight["layer"][] = [
    "KNOWLEDGE",
    "RECOMMENDATION",
    "PREDICTION",
    "DECISION",
  ];

  return layers.map((layer) => optimizeWeight(layer, report, weightTemplate));
}

export const weightOptimizer = {
  optimize: optimizeWeight,
  optimizeAll: optimizeAllWeights,
};
