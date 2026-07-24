import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import type {
  AdaptiveTemplate,
  RecommendationLearning,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { roundTo } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Learns recommendation adaptations from reinjection report. */
export function learnRecommendation(
  template: AdaptiveTemplate,
  report: KnowledgeReinjectionReport,
  update: KnowledgeReinjectionReport["recommendationUpdates"][0]
): RecommendationLearning {
  const learningDelta = roundTo(
    (update.newConfidence - update.previousConfidence) * template.learningRate
  );
  const adaptiveRank = Math.max(1, update.newRank + Math.round(learningDelta * -0.5));
  const adaptiveConfidence = Math.min(100, update.newConfidence + Math.round(learningDelta * 10));

  return {
    id: generateId(),
    recommendationCode: update.recommendationCode,
    previousRank: update.previousRank,
    adaptiveRank,
    previousConfidence: update.previousConfidence,
    adaptiveConfidence,
    effectivenessScore: update.effectivenessScore,
    learningDelta,
  };
}

/** Learns all recommendation adaptations. */
export function learnAllRecommendations(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): RecommendationLearning[] {
  const recTemplates = templates.filter((t) => t.category === "RECOMMENDATION");
  const defaultTemplate = recTemplates[0];

  return report.recommendationUpdates.map((update) =>
    learnRecommendation(defaultTemplate ?? templates[0], report, update)
  );
}

export const recommendationLearningEngine = {
  learn: learnRecommendation,
  learnAll: learnAllRecommendations,
};
