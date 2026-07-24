import { generateId } from "@/lib/core/utils/id";
import type { VerificationReport } from "@/features/engineering-verification/types/verification.types";
import { SOP_CONFIDENCE_THRESHOLDS } from "@/features/engineering-feedback/constants/feedback-config";
import type {
  FeedbackTemplate,
  SopRecommendation,
} from "@/features/engineering-feedback/types/feedback.types";
import { clamp } from "@/features/engineering-feedback/shared/validation.helper";

/** Derives SOP priority from verification failures. */
function derivePriority(
  failedCount: number,
  complianceRate: number
): SopRecommendation["priority"] {
  if (failedCount > 2 || complianceRate < 0.6) return "HIGH";
  if (failedCount > 0 || complianceRate < 0.8) return "MEDIUM";
  return "LOW";
}

/** Generates SOP recommendation from template and report. */
export function evolveSop(
  template: FeedbackTemplate,
  report: VerificationReport
): SopRecommendation | null {
  const relevantVerifications = report.verifications.filter((v) =>
    template.verificationCategories.includes(v.category)
  );

  if (relevantVerifications.length === 0) return null;

  const failedCount = relevantVerifications.filter(
    (v) => v.status === "FAILED" || v.status === "REOPENED"
  ).length;

  const improvements = report.improvements.filter((imp) =>
    relevantVerifications.some((v) => v.code === imp.verificationCode)
  );

  const rootCauses = report.rootCauses.filter((r) =>
    relevantVerifications.some((v) => v.id === r.verificationId)
  );

  const currentSop = `${template.engineeringCategory} standard operating procedure — ${template.title}`;
  const revisionReasons: string[] = [];

  if (failedCount > 0) {
    revisionReasons.push(`${failedCount} verification failure(s) indicate SOP gaps`);
  }
  for (const rc of rootCauses) {
    if (rc.status === "VALIDATED") {
      revisionReasons.push(`Validated root cause: ${rc.rootCause}`);
    }
  }
  for (const imp of improvements.slice(0, 2)) {
    revisionReasons.push(imp.description);
  }

  if (revisionReasons.length === 0 && report.overallScore >= 80) return null;

  const confidence = clamp(
    Math.round(
      template.baseConfidence -
        failedCount * 5 +
        (report.compliance.complianceRate > 0.8 ? 10 : 0)
    ),
    40,
    100
  ) / 100;

  const recommendedSop =
    revisionReasons.length > 0
      ? `${currentSop} — REVISE: ${revisionReasons[0]}`
      : `${currentSop} — Minor updates recommended based on verification outcomes`;

  return {
    id: generateId(),
    code: template.code,
    currentSop,
    recommendedSop,
    reason: revisionReasons.join("; ") || "Verification outcomes suggest SOP refinement",
    confidence,
    priority: derivePriority(failedCount, report.compliance.complianceRate),
  };
}

/** Generates SOP recommendations for all SOP templates. */
export function evolveAllSops(
  report: VerificationReport,
  templates: FeedbackTemplate[]
): SopRecommendation[] {
  return templates
    .filter((t) => t.category === "SOP")
    .map((template) => evolveSop(template, report))
    .filter((s): s is SopRecommendation => s !== null)
    .sort((a, b) => {
      const priorityOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
}

export const sopEvolutionEngine = {
  evolve: evolveSop,
  evolveAll: evolveAllSops,
};
