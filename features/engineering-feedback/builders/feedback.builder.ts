import { generateId } from "@/lib/core/utils/id";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import { generateLessons, rankLessons } from "@/features/engineering-feedback/lesson/lesson.engine";
import { detectPatterns } from "@/features/engineering-feedback/pattern/pattern.engine";
import { assessAllSkills } from "@/features/engineering-feedback/skills/skill.engine";
import { evolveAllSops } from "@/features/engineering-feedback/sop/sop-evolution.engine";
import { generateAllKnowledgeFeedback } from "@/features/engineering-feedback/knowledge/knowledge-feedback.engine";
import { calculateLearningScoreFromTemplates } from "@/features/engineering-feedback/learning/learning-score.engine";
import { feedbackRegistry } from "@/features/engineering-feedback/registry/feedback-registry";
import type {
  FeedbackSnapshot,
  FeedbackTemplate,
  ImprovementSuggestion,
} from "@/features/engineering-feedback/types/feedback.types";

/** Builds improvement suggestions from verification improvements and reopen plans. */
function buildImprovementSuggestions(
  report: VerificationReport
): ImprovementSuggestion[] {
  const suggestions: ImprovementSuggestion[] = [];

  for (const improvement of report.improvements) {
    suggestions.push({
      id: generateId(),
      title: improvement.title,
      description: improvement.description,
      priority: improvement.priority,
      category: "LESSON",
      sourceVerificationCode: improvement.verificationCode,
    });
  }

  for (const plan of report.reopenPlans) {
    for (const action of plan.requiredActions) {
      suggestions.push({
        id: generateId(),
        title: `Reopen action: ${plan.verificationCode}`,
        description: action,
        priority: "HIGH",
        category: "SOP",
        sourceVerificationCode: plan.verificationCode,
      });
    }
  }

  const seen = new Set<string>();
  return suggestions.filter((s) => {
    const key = s.title;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Builds a complete feedback snapshot from verification report. */
export function buildFeedbackSnapshot(
  report: VerificationReport,
  templates?: FeedbackTemplate[]
): FeedbackSnapshot {
  const registry = templates ?? feedbackRegistry.list();

  const lessonsLearned = rankLessons(generateLessons(report, registry));
  const recurringPatterns = detectPatterns(report, registry);
  const skillAssessments = assessAllSkills(report, registry);
  const sopRecommendations = evolveAllSops(report, registry);
  const knowledgeFeedback = generateAllKnowledgeFeedback(report, registry);
  const improvementSuggestions = buildImprovementSuggestions(report);
  const learningScore = calculateLearningScoreFromTemplates(
    report,
    registry,
    lessonsLearned,
    recurringPatterns,
    skillAssessments
  );

  return {
    lessonsLearned,
    recurringPatterns,
    skillAssessments,
    sopRecommendations,
    knowledgeFeedback,
    improvementSuggestions,
    learningScore,
  };
}

export const feedbackBuilder = {
  build: buildFeedbackSnapshot,
};
