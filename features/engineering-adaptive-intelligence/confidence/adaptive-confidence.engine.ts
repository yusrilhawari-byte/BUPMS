import { generateId } from "@/lib/core/utils/id";
import type { KnowledgeReinjectionReport } from "@/features/engineering-knowledge-reinjection/types/reinjection.types";
import { CONFIDENCE_ADAPTATION_FACTOR } from "@/features/engineering-adaptive-intelligence/constants/adaptive-config";
import type {
  AdaptiveConfidence,
  AdaptiveTemplate,
} from "@/features/engineering-adaptive-intelligence/types/adaptive.types";
import { clamp } from "@/features/engineering-adaptive-intelligence/shared/validation.helper";

/** Calculates adaptive confidence for a target. */
export function calculateAdaptiveConfidence(
  template: AdaptiveTemplate,
  report: KnowledgeReinjectionReport,
  targetType: AdaptiveConfidence["targetType"],
  targetCode: string,
  baseConfidence: number
): AdaptiveConfidence {
  const factors: string[] = [];

  const matchingUpdates = report.confidenceUpdates.filter(
    (u) => u.targetType === targetType || u.targetCode === targetCode
  );
  const avgAdjustment =
    matchingUpdates.length > 0
      ? matchingUpdates.reduce((s, u) => s + u.adjustment, 0) / matchingUpdates.length
      : 0;

  if (avgAdjustment !== 0) {
    factors.push(`Confidence calibration: ${Math.round(avgAdjustment)}`);
  }

  const matureEvolution = report.evolutionHistory.filter(
    (e) => e.stage === "MATURE" || e.stage === "ACTIVE"
  ).length;
  if (matureEvolution > 0) {
    factors.push(`Knowledge maturity: ${matureEvolution} mature/active entries`);
  }

  const promotionBoost = report.promotedKnowledge.length > 0 ? 5 : 0;
  if (promotionBoost > 0) factors.push(`Promotion boost: +${promotionBoost}`);

  const learningFactor = avgAdjustment * CONFIDENCE_ADAPTATION_FACTOR * template.learningRate;
  const adaptiveConfidence = clamp(
    Math.round(baseConfidence + learningFactor * 10 + promotionBoost),
    0,
    100
  );

  return {
    id: generateId(),
    targetType,
    targetCode,
    baseConfidence,
    adaptiveConfidence,
    factors,
  };
}

/** Calculates all adaptive confidence scores. */
export function calculateAllAdaptiveConfidence(
  report: KnowledgeReinjectionReport,
  templates: AdaptiveTemplate[]
): AdaptiveConfidence[] {
  const confTemplate = templates.find((t) => t.category === "CONFIDENCE") ?? templates[0];
  const results: AdaptiveConfidence[] = [];

  for (const update of report.confidenceUpdates) {
    results.push(
      calculateAdaptiveConfidence(
        confTemplate,
        report,
        update.targetType,
        update.targetCode,
        update.newConfidence
      )
    );
  }

  if (report.promotedKnowledge.length > 0) {
    const avgPromotedConfidence =
      report.promotedKnowledge.reduce((s, p) => s + p.newConfidence, 0) /
      report.promotedKnowledge.length;

    results.push(
      calculateAdaptiveConfidence(
        confTemplate,
        report,
        "PLANT",
        "PLANT-PROFILE",
        avgPromotedConfidence
      )
    );
  }

  const seen = new Set<string>();
  return results.filter((r) => {
    const key = `${r.targetType}-${r.targetCode}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const adaptiveConfidenceEngine = {
  calculate: calculateAdaptiveConfidence,
  calculateAll: calculateAllAdaptiveConfidence,
};
