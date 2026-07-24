import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import {
  DEFAULT_LAYER_WEIGHTS,
  WEIGHT_ADJUSTMENT_CAP,
} from "@/features/engineering-adaptive-intelligence/constants/adaptive-config";
import type {
  AdaptiveTemplate,
  AdaptiveWeight,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { clamp, roundTo } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Calculates adaptive weight for a layer. */
export function calculateAdaptiveWeight(
  layer: AdaptiveWeight["layer"],
  report: KnowledgeReinjectionReport,
  template: AdaptiveTemplate
): AdaptiveWeight {
  const previousWeight = DEFAULT_LAYER_WEIGHTS[layer];
  const layerUpdates = report.confidenceUpdates.filter((u) => u.targetType === layer);

  const avgAdjustment =
    layerUpdates.length > 0
      ? layerUpdates.reduce((s, u) => s + u.adjustment, 0) / layerUpdates.length
      : 0;

  const promotionBoost =
    report.promotedKnowledge.length > report.retiredKnowledge.length ? 0.02 : -0.02;

  const rawAdjustment = (avgAdjustment / 100) * template.learningRate + promotionBoost;
  const cappedAdjustment = clamp(rawAdjustment, -WEIGHT_ADJUSTMENT_CAP, WEIGHT_ADJUSTMENT_CAP);
  const adaptiveWeight = clamp(roundTo(previousWeight + cappedAdjustment, 3), 0.05, 0.5);

  return {
    id: generateId(),
    layer,
    previousWeight,
    adaptiveWeight,
    adjustmentReason: `Layer ${layer}: avg confidence adjustment ${Math.round(avgAdjustment)}, promotion bias ${promotionBoost > 0 ? "+" : ""}${promotionBoost}`,
  };
}

/** Calculates adaptive weights for all layers. */
export function calculateAllAdaptiveWeights(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): AdaptiveWeight[] {
  const weightTemplate = templates.find((t) => t.category === "WEIGHT") ?? templates[0];
  const layers: AdaptiveWeight["layer"][] = [
    "KNOWLEDGE",
    "RECOMMENDATION",
    "PREDICTION",
    "DECISION",
  ];

  return layers.map((layer) => calculateAdaptiveWeight(layer, report, weightTemplate));
}

export const adaptiveWeightEngine = {
  calculate: calculateAdaptiveWeight,
  calculateAll: calculateAllAdaptiveWeights,
};
