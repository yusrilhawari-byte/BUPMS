import { generateId } from "@/lib/core/utils/id";
import type { FeedbackReport } from "@/features/engineering-feedback/types/feedback.types";
import type {
  PredictionUpdate,
  ReinjectionTemplate,
} from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { clamp } from "@/features/engineering-knowledge-reinjection/shared/validation.helper";

/** Calibrates prediction from template and feedback. */
export function calibratePrediction(
  template: ReinjectionTemplate,
  report: FeedbackReport,
  predictionCode: string,
  baseConfidence: number
): PredictionUpdate | null {
  const increasingPatterns = report.recurringPatterns.filter(
    (p) => p.trend === "INCREASING"
  ).length;
  const decreasingPatterns = report.recurringPatterns.filter(
    (p) => p.trend === "DECREASING"
  ).length;

  if (increasingPatterns === 0 && decreasingPatterns === 0 && report.learningScore.score < 50) {
    return null;
  }

  const accuracyScore = clamp(
    Math.round(
      report.learningScore.score * 0.5 +
        (decreasingPatterns / Math.max(report.recurringPatterns.length, 1)) * 50
    ),
    0,
    100
  );

  const reliabilityScore = clamp(
    Math.round(accuracyScore * 0.7 + template.confidenceThreshold * 0.3),
    0,
    100
  );

  const confidenceAdjustment =
    increasingPatterns > decreasingPatterns ? -5 : increasingPatterns < decreasingPatterns ? 5 : 0;

  return {
    id: generateId(),
    predictionCode,
    previousConfidence: baseConfidence,
    newConfidence: clamp(baseConfidence + confidenceAdjustment, 0, 100),
    accuracyScore,
    reliabilityScore,
    reason: `Pattern trend analysis — ${increasingPatterns} increasing, ${decreasingPatterns} decreasing patterns`,
  };
}

/** Calibrates all predictions from templates. */
export function calibrateAllPredictions(
  report: FeedbackReport,
  templates: ReinjectionTemplate[]
): PredictionUpdate[] {
  return templates
    .filter((t) => t.category === "PREDICTION")
    .map((template) =>
      calibratePrediction(template, report, template.code, template.confidenceThreshold)
    )
    .filter((u): u is PredictionUpdate => u !== null);
}

export const predictionCalibrationEngine = {
  calibrate: calibratePrediction,
  calibrateAll: calibrateAllPredictions,
};
