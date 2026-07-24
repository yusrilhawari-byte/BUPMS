import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import type {
  DecisionUpdate,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { clamp } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/** Maps learning score to decision priority. */
function mapScoreToPriority(score: number): string {
  if (score >= 85) return "CRITICAL";
  if (score >= 70) return "HIGH";
  if (score >= 50) return "MEDIUM";
  return "LOW";
}

/** Calibrates decision from template and feedback. */
export function calibrateDecision(
  template: ReinjectionTemplate,
  report: FeedbackReport,
  decisionCode: string,
  baseConfidence: number,
  basePriority: string
): DecisionUpdate | null {
  const avgSkillScore =
    report.skillAssessments.length > 0
      ? report.skillAssessments.reduce((s, sk) => s + sk.engineeringQualityScore, 0) /
        report.skillAssessments.length
      : 50;

  if (avgSkillScore < 40 && report.learningScore.score < 40) return null;

  const newConfidence = clamp(
    Math.round(baseConfidence * 0.4 + avgSkillScore * 0.4 + report.learningScore.score * 0.2),
    0,
    100
  );

  const newPriority = mapScoreToPriority(report.learningScore.score);

  const strategyAdjustment =
    report.recurringPatterns.length > 2
      ? "Shift to preventive strategy — recurring patterns detected"
      : report.learningScore.score >= 75
        ? "Maintain current decision strategy — high learning maturity"
        : "Review decision criteria — moderate learning maturity";

  return {
    id: generateId(),
    decisionCode,
    previousConfidence: baseConfidence,
    newConfidence,
    previousPriority: basePriority,
    newPriority,
    strategyAdjustment,
    reason: `Calibrated from skill assessment (avg ${Math.round(avgSkillScore)}) and learning score ${report.learningScore.score}`,
  };
}

/** Calibrates all decisions from templates. */
export function calibrateAllDecisions(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): DecisionUpdate[] {
  return templates
    .filter((t) => t.category === "DECISION")
    .map((template) =>
      calibrateDecision(
        template,
        report,
        template.code,
        template.confidenceThreshold,
        "MEDIUM"
      )
    )
    .filter((u): u is DecisionUpdate => u !== null);
}

export const decisionCalibrationEngine = {
  calibrate: calibrateDecision,
  calibrateAll: calibrateAllDecisions,
};
