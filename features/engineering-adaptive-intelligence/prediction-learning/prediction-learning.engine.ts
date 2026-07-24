import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import type {
  AdaptiveTemplate,
  PredictionLearning,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { clamp, roundTo } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Learns prediction adaptations from reinjection report. */
export function learnPrediction(
  template: AdaptiveTemplate,
  report: KnowledgeReinjectionReport,
  update: KnowledgeReinjectionReport["predictionUpdates"][0]
): PredictionLearning {
  const learningDelta = roundTo(
    (update.newConfidence - update.previousConfidence) * template.learningRate
  );
  const adaptiveConfidence = clamp(
    Math.round(update.newConfidence + learningDelta * 10),
    0,
    100
  );
  const adaptiveProbability = clamp(
    roundTo(update.accuracyScore / 100 * (1 + learningDelta)),
    0,
    1
  );

  return {
    id: generateId(),
    predictionCode: update.predictionCode,
    previousConfidence: update.previousConfidence,
    adaptiveConfidence,
    adaptiveProbability,
    reliabilityScore: update.reliabilityScore,
    accuracyScore: update.accuracyScore,
    learningDelta,
  };
}

/** Learns all prediction adaptations. */
export function learnAllPredictions(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): PredictionLearning[] {
  const predTemplates = templates.filter((t) => t.category === "PREDICTION");
  const defaultTemplate = predTemplates[0];

  return report.predictionUpdates.map((update) =>
    learnPrediction(defaultTemplate ?? templates[0], report, update)
  );
}

export const predictionLearningEngine = {
  learn: learnPrediction,
  learnAll: learnAllPredictions,
};
