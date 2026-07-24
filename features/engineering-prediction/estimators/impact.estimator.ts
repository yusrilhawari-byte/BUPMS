import type { EngineeringKnowledge } from "@/features/engineering-knowledge/types/knowledge.types";
import type { PredictionTemplate } from "@/features/engineering-prediction/types/prediction.types";
import { clamp } from "@/features/engineering-prediction/shared/validation.helper";

/** Minimal knowledge context needed for impact estimation. */
export type ImpactEstimationContext = Pick<
  EngineeringKnowledge,
  "code" | "rankScore" | "relatedRules" | "difficulty"
>;

/** Estimates financial impact loss from template and knowledge context. */
export function estimateImpactLoss(
  knowledge: ImpactEstimationContext,
  template: PredictionTemplate,
  probability: number
): number {
  const rankMultiplier = 1 + ((knowledge.rankScore ?? 50) - 50) / 100;
  const probabilityFactor = probability / 100;
  const ruleMultiplier = 1 + knowledge.relatedRules.length * 0.1;

  const loss = template.baseImpactLoss * rankMultiplier * probabilityFactor * ruleMultiplier;
  return Math.round(loss);
}

/** Estimates potential savings if the predicted event is prevented. */
export function estimateSavingIfPrevented(
  knowledge: ImpactEstimationContext,
  template: PredictionTemplate
): number {
  const rankMultiplier = 1 + ((knowledge.rankScore ?? 50) - 50) / 200;
  const saving = template.baseSavingIfPrevented * rankMultiplier;
  return Math.round(saving);
}

/** Formats estimated impact as human-readable string. */
export function formatEstimatedImpact(
  loss: number,
  template: PredictionTemplate
): string {
  if (loss >= 100000) {
    return `High impact — estimated ${(loss / 1000).toFixed(0)}K annual loss (${template.category})`;
  }
  if (loss >= 10000) {
    return `Moderate impact — estimated ${(loss / 1000).toFixed(0)}K annual loss`;
  }
  return `Low-moderate impact — estimated ${loss.toLocaleString()} annual loss`;
}

/** Estimates occurrence window from degradation rate and current signal. */
export function estimateOccurrence(
  currentSignal: number,
  degradationRate: number,
  predictionWindow: string
): string {
  if (degradationRate <= 0) return `Stable — monitor within ${predictionWindow}`;

  const monthsToEvent = Math.ceil((1.0 - currentSignal) / degradationRate);
  if (monthsToEvent <= 0) return "Imminent — within 1 month";
  if (monthsToEvent <= 3) return `Near-term — within ${monthsToEvent} month(s)`;
  if (monthsToEvent <= 6) return `Medium-term — within ${monthsToEvent} months`;
  return `Long-term — within ${predictionWindow}`;
}

/** Computes normalized impact score (0–100) for ranking. */
export function computeImpactScore(loss: number, maxLoss: number = 200000): number {
  return Math.round(clamp((loss / maxLoss) * 100, 0, 100) * 100) / 100;
}

export const impactEstimator = {
  loss: estimateImpactLoss,
  saving: estimateSavingIfPrevented,
  format: formatEstimatedImpact,
  occurrence: estimateOccurrence,
  score: computeImpactScore,
};
