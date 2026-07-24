import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import { SOP_RETIREMENT_PRIORITY } from "@/features/engineering-knowledge-reinjection/constants/reinjection-config";
import type {
  ReinjectionTemplate,
  RetiredKnowledge,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";

/** Retires knowledge from a single template and feedback context. */
export function retireKnowledge(
  template: ReinjectionTemplate,
  report: FeedbackReport
): RetiredKnowledge | null {
  const matchingFeedback = report.knowledgeFeedback.filter((kf) =>
    kf.code.toLowerCase().includes(template.engineeringCategory) ||
    template.engineeringCategory === "general"
  );

  const toRetire = matchingFeedback.filter(
    (kf) =>
      kf.retirementRecommendation ||
      kf.failureRate >= template.retirementThreshold
  );

  if (toRetire.length === 0) {
    const deprecatedSops = report.sopRecommendations.filter(
      (s) =>
        s.priority === SOP_RETIREMENT_PRIORITY &&
        s.currentSop.toLowerCase().includes(template.engineeringCategory)
    );
    if (deprecatedSops.length === 0) return null;

    const sop = deprecatedSops[0];
    return {
      id: generateId(),
      code: template.code,
      title: `Retire SOP: ${template.engineeringCategory}`,
      engineeringCategory: template.engineeringCategory,
      retirementReason: sop.reason,
      failureRate: 0,
      lastUsedAt: report.timestamp,
      replacementSuggestion: sop.recommendedSop,
    };
  }

  const target = toRetire[0];
  const matchingLesson = report.lessonsLearned.find(
    (l) => l.engineeringCategory === template.engineeringCategory
  );

  return {
    id: generateId(),
    code: template.code,
    title: `Retire ${template.engineeringCategory} knowledge`,
    engineeringCategory: template.engineeringCategory,
    retirementReason: target.suggestedRevision,
    failureRate: target.failureRate,
    lastUsedAt: report.timestamp,
    replacementSuggestion: matchingLesson
      ? `Replace with lesson: ${matchingLesson.title}`
      : undefined,
  };
}

/** Retires knowledge for all retirement templates. */
export function retireAllKnowledge(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): RetiredKnowledge[] {
  return templates
    .filter((t) => t.category === "RETIREMENT")
    .map((template) => retireKnowledge(template, report))
    .filter((r): r is RetiredKnowledge => r !== null);
}

export const knowledgeRetirementEngine = {
  retire: retireKnowledge,
  retireAll: retireAllKnowledge,
};
