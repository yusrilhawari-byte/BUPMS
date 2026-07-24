import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import type {
  RecommendationUpdate,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { clamp } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/** Calibrates recommendation from template and feedback. */
export function calibrateRecommendation(
  template: ReinjectionTemplate,
  report: FeedbackReport,
  recommendationCode: string,
  baseRank: number,
  baseConfidence: number
): RecommendationUpdate | null {
  const relevantImprovements = report.improvementSuggestions.filter(
    (imp) =>
      imp.category === "LESSON" || imp.category === "SOP"
  );

  if (relevantImprovements.length === 0 && report.learningScore.score < 60) {
    return null;
  }

  const effectivenessScore = clamp(
    Math.round(
      report.learningScore.score * 0.4 +
        report.skillAssessments.reduce(
          (s, sk) => s + sk.engineeringQualityScore,
          0
        ) / Math.max(report.skillAssessments.length, 1) * 0.6
    ),
    0,
    100
  );

  const rankAdjustment = effectivenessScore > 75 ? -5 : effectivenessScore < 50 ? 5 : 0;
  const confidenceAdjustment = (effectivenessScore - baseConfidence) * 0.3;

  return {
    id: generateId(),
    recommendationCode,
    previousRank: baseRank,
    newRank: clamp(baseRank + rankAdjustment, 1, 100),
    previousConfidence: baseConfidence,
    newConfidence: clamp(Math.round(baseConfidence + confidenceAdjustment), 0, 100),
    effectivenessScore,
    reason: `Calibrated from feedback — ${relevantImprovements.length} improvement(s), learning score ${report.learningScore.score}`,
  };
}

/** Calibrates all recommendations from templates. */
export function calibrateAllRecommendations(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): RecommendationUpdate[] {
  return templates
    .filter((t) => t.category === "RECOMMENDATION")
    .map((template, index) =>
      calibrateRecommendation(
        template,
        report,
        template.code,
        (index + 1) * 10,
        template.confidenceThreshold
      )
    )
    .filter((u): u is RecommendationUpdate => u !== null);
}

export const recommendationCalibrationEngine = {
  calibrate: calibrateRecommendation,
  calibrateAll: calibrateAllRecommendations,
};
