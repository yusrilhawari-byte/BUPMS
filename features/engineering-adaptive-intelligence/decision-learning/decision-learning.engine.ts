import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import type {
  AdaptiveTemplate,
  DecisionLearning,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { clamp, roundTo } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Learns decision adaptations from reinjection report. */
export function learnDecision(
  template: AdaptiveTemplate,
  report: KnowledgeReinjectionReport,
  update: KnowledgeReinjectionReport["decisionUpdates"][0]
): DecisionLearning {
  const learningDelta = roundTo(
    (update.newConfidence - update.previousConfidence) * template.learningRate
  );
  const adaptiveConfidence = clamp(
    Math.round(update.newConfidence + learningDelta * 10),
    0,
    100
  );

  const promotedCount = report.promotedKnowledge.length;
  const effectivenessScore = clamp(
    Math.round(adaptiveConfidence * 0.6 + promotedCount * 5),
    0,
    100
  );

  return {
    id: generateId(),
    decisionCode: update.decisionCode,
    previousConfidence: update.previousConfidence,
    adaptiveConfidence,
    previousPriority: update.previousPriority,
    adaptivePriority: update.newPriority,
    strategyAdjustment: update.strategyAdjustment,
    effectivenessScore,
  };
}

/** Learns all decision adaptations. */
export function learnAllDecisions(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): DecisionLearning[] {
  const decTemplates = templates.filter((t) => t.category === "DECISION");
  const defaultTemplate = decTemplates[0];

  return report.decisionUpdates.map((update) =>
    learnDecision(defaultTemplate ?? templates[0], report, update)
  );
}

export const decisionLearningEngine = {
  learn: learnDecision,
  learnAll: learnAllDecisions,
};
