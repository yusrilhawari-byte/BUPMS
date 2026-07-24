import { generateId } from "@/lib/core/utils/id";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import { KNOWLEDGE_RETIREMENT_THRESHOLD } from "@/features/engineering-feedback/constants/feedback-config";
import type {
  FeedbackTemplate,
  KnowledgeFeedback,
} from "@/features/engineering-feedback/types/feedback.types";
import { clamp, roundTo } from "@/features/engineering-feedback/shared/validation.helper";

/** Generates knowledge feedback from template and report. */
export function generateKnowledgeFeedback(
  template: FeedbackTemplate,
  report: VerificationReport
): KnowledgeFeedback {
  const relevantVerifications = report.verifications.filter((v) =>
    template.verificationCategories.includes(v.category)
  );

  const total = relevantVerifications.length || 1;
  const verified = relevantVerifications.filter((v) => v.status === "VERIFIED").length;
  const failed = relevantVerifications.filter(
    (v) => v.status === "FAILED" || v.status === "REOPENED"
  ).length;

  const successRate = roundTo(verified / total);
  const failureRate = roundTo(failed / total);

  const knowledgeEffectiveness = clamp(
    Math.round(
      report.effectiveness.overallEffectiveness * 0.4 +
        successRate * 100 * 0.4 +
        report.overallScore * 0.2
    ),
    0,
    100
  );

  const confidenceAdjustment = roundTo(
    (successRate - failureRate) * 0.2,
    2
  );

  const retirementRecommendation = failureRate >= KNOWLEDGE_RETIREMENT_THRESHOLD;

  const suggestedRevision = retirementRecommendation
    ? `Retire outdated ${template.engineeringCategory} knowledge — failure rate ${Math.round(failureRate * 100)}%`
    : failureRate > 0.15
      ? `Revise ${template.engineeringCategory} knowledge articles to address ${failed} failure(s)`
      : `Knowledge effective — maintain with periodic review`;

  return {
    id: generateId(),
    code: template.code,
    knowledgeEffectiveness,
    knowledgeUsageCount: relevantVerifications.length,
    successRate,
    failureRate,
    confidenceAdjustment,
    suggestedRevision,
    retirementRecommendation,
  };
}

/** Generates knowledge feedback for all knowledge templates. */
export function generateAllKnowledgeFeedback(
  report: VerificationReport,
  templates: FeedbackTemplate[]
): KnowledgeFeedback[] {
  return templates
    .filter((t) => t.category === "KNOWLEDGE")
    .map((template) => generateKnowledgeFeedback(template, report));
}

export const knowledgeFeedbackEngine = {
  generate: generateKnowledgeFeedback,
  generateAll: generateAllKnowledgeFeedback,
};
