import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import {
  DEFAULT_PROMOTION_BOOST,
  LEARNING_SCORE_PROMOTION_THRESHOLD,
} from "@/features/engineering-knowledge-reinjection/constants/reinjection-config";
import type {
  PromotedKnowledge,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { clamp } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/** Promotes knowledge from a single template and feedback context. */
export function promoteKnowledge(
  template: ReinjectionTemplate,
  report: FeedbackReport
): PromotedKnowledge | null {
  const matchingFeedback = report.knowledgeFeedback.filter((kf) =>
    kf.code.includes(template.engineeringCategory.toUpperCase().slice(0, 4)) ||
    template.engineeringCategory === "general"
  );

  const matchingLessons = report.lessonsLearned.filter((l) =>
    l.engineeringCategory === template.engineeringCategory ||
    template.engineeringCategory === "general"
  );

  const highPerforming = matchingFeedback.filter(
    (kf) =>
      kf.knowledgeEffectiveness >= template.confidenceThreshold &&
      kf.successRate >= 0.7 &&
      !kf.retirementRecommendation
  );

  if (highPerforming.length === 0 && matchingLessons.length === 0) return null;
  if (report.learningScore.score < LEARNING_SCORE_PROMOTION_THRESHOLD && highPerforming.length === 0) {
    return null;
  }

  const source = highPerforming[0] ?? matchingFeedback[0];
  const previousConfidence = source?.knowledgeEffectiveness ?? template.confidenceThreshold;
  const boost = template.promotionBoost || DEFAULT_PROMOTION_BOOST;
  const newConfidence = clamp(previousConfidence + boost, 0, 100);

  const lesson = matchingLessons[0];

  return {
    id: generateId(),
    code: template.code,
    title: template.title,
    engineeringCategory: template.engineeringCategory,
    previousConfidence,
    newConfidence,
    promotionReason: lesson
      ? `Lesson learned: ${lesson.title} — effectiveness ${previousConfidence}%`
      : `High-performing knowledge — success rate ${Math.round((source?.successRate ?? 0) * 100)}%`,
    sourceLessonCode: lesson?.code,
  };
}

/** Promotes knowledge for all promotion templates. */
export function promoteAllKnowledge(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): PromotedKnowledge[] {
  return templates
    .filter((t) => t.category === "PROMOTION")
    .map((template) => promoteKnowledge(template, report))
    .filter((p): p is PromotedKnowledge => p !== null);
}

/** Ranks promoted knowledge by new confidence. */
export function rankPromotedKnowledge(
  promoted: PromotedKnowledge[]
): PromotedKnowledge[] {
  return [...promoted]
    .map((p) => ({
      ...p,
      rankScore: p.newConfidence * 0.6 + (p.sourceLessonCode ? 20 : 0),
    }))
    .sort((a, b) => (b.rankScore ?? 0) - (a.rankScore ?? 0));
}

export const knowledgePromotionEngine = {
  promote: promoteKnowledge,
  promoteAll: promoteAllKnowledge,
  rank: rankPromotedKnowledge,
};
