import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import type {
  ConfidenceUpdate,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { clamp } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/** Calibrates confidence for a target layer from feedback. */
export function calibrateConfidence(
  template: ReinjectionTemplate,
  report: FeedbackReport,
  targetCode: string,
  previousConfidence: number
): ConfidenceUpdate {
  const adjustment = report.knowledgeFeedback.reduce(
    (sum, kf) => sum + kf.confidenceAdjustment,
    0
  ) / Math.max(report.knowledgeFeedback.length, 1);

  const learningBonus = report.learningScore.score > 70 ? 5 : 0;
  const patternPenalty = report.recurringPatterns.filter(
    (p) => p.trend === "INCREASING"
  ).length * 3;

  const totalAdjustment = adjustment * 100 + learningBonus - patternPenalty;
  const newConfidence = clamp(Math.round(previousConfidence + totalAdjustment), 0, 100);

  return {
    id: generateId(),
    targetType: template.targetLayer,
    targetCode,
    previousConfidence,
    newConfidence,
    adjustment: newConfidence - previousConfidence,
    reason: `Calibrated from feedback — learning score ${report.learningScore.score}, maturity ${report.maturityLevel}`,
  };
}

/** Calibrates confidence for all confidence templates. */
export function calibrateAllConfidence(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): ConfidenceUpdate[] {
  const updates: ConfidenceUpdate[] = [];

  for (const template of templates.filter((t) => t.category === "CONFIDENCE")) {
    for (const kf of report.knowledgeFeedback) {
      updates.push(
        calibrateConfidence(
          template,
          report,
          kf.code,
          kf.knowledgeEffectiveness
        )
      );
    }
  }

  const seen = new Set<string>();
  return updates.filter((u) => {
    const key = `${u.targetType}-${u.targetCode}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const confidenceCalibrationEngine = {
  calibrate: calibrateConfidence,
  calibrateAll: calibrateAllConfidence,
};
