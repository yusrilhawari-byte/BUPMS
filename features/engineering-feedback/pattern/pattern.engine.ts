import { generateId } from "@/lib/core/utils/id";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import { PATTERN_MIN_FREQUENCY } from "@/features/engineering-feedback/constants/feedback-config";
import type {
  FeedbackTemplate,
  PatternTrend,
  RecurringPattern,
} from "@/features/engineering-feedback/types/feedback.types";
import { clamp, roundTo } from "@/features/engineering-feedback/shared/validation.helper";

/** Resolves pattern trend from verification failure rate. */
function resolveTrend(failureRate: number): PatternTrend {
  if (failureRate > 0.2) return "INCREASING";
  if (failureRate < 0.05) return "DECREASING";
  return "STABLE";
}

/** Counts matching verifications for a pattern template. */
function countPatternFrequency(
  report: VerificationReport,
  template: FeedbackTemplate
): number {
  return report.verifications.filter(
    (v) =>
      template.verificationCategories.includes(v.category) &&
      (v.status === "FAILED" || v.status === "REOPENED" || v.reopenRequired)
  ).length;
}

/** Detects a single recurring pattern from template. */
export function detectPattern(
  template: FeedbackTemplate,
  report: VerificationReport
): RecurringPattern | null {
  const frequency = countPatternFrequency(report, template);
  if (frequency < PATTERN_MIN_FREQUENCY && template.category === "PATTERN") {
    const relatedEvidence = report.evidence.filter((e) =>
      e.description.toLowerCase().includes(template.engineeringCategory)
    );
    if (relatedEvidence.length < PATTERN_MIN_FREQUENCY) return null;
  }

  const totalRelevant = report.verifications.filter((v) =>
    template.verificationCategories.includes(v.category)
  ).length;

  const effectiveFrequency = Math.max(
    frequency,
    report.rootCauses.filter((r) => r.status === "VALIDATED").length
  );

  if (effectiveFrequency < 1 && totalRelevant === 0) return null;

  const failureRate =
    totalRelevant > 0
      ? report.verifications.filter(
          (v) =>
            template.verificationCategories.includes(v.category) &&
            v.status === "FAILED"
        ).length / totalRelevant
      : 0;

  return {
    id: generateId(),
    code: template.code,
    pattern: template.title,
    frequency: Math.max(effectiveFrequency, 1),
    confidence: clamp(
      Math.round(template.baseConfidence * (1 - failureRate * 0.5)),
      30,
      100
    ),
    trend: resolveTrend(failureRate),
    affectedEquipment: template.affectedEquipment,
  };
}

/** Detects all recurring patterns from verification report. */
export function detectPatterns(
  report: VerificationReport,
  templates: FeedbackTemplate[]
): RecurringPattern[] {
  const patternTemplates = templates.filter((t) => t.category === "PATTERN");

  return patternTemplates
    .map((template) => detectPattern(template, report))
    .filter((p): p is RecurringPattern => p !== null)
    .sort((a, b) => b.frequency - a.frequency);
}

export const patternEngine = {
  detect: detectPattern,
  detectAll: detectPatterns,
};
