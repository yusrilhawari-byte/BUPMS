import type { EngineeringKnowledge } from "@/features/engineering-knowledge/types/knowledge.types";
import type { PredictionTemplate } from "@/features/engineering-prediction/types/prediction.types";
import {
  DEFAULT_SIGNAL_SERIES_LENGTH,
  DIFFICULTY_DEGRADATION_FACTOR,
} from "@/features/engineering-prediction/constants/prediction-config";
import { clamp } from "@/features/engineering-prediction/shared/validation.helper";

/** Derives a deterministic degradation signal series from knowledge context. */
export function deriveSignalSeries(
  knowledge: EngineeringKnowledge,
  template: PredictionTemplate,
  length: number = DEFAULT_SIGNAL_SERIES_LENGTH
): number[] {
  const rankFactor = (knowledge.rankScore ?? 50) / 100;
  const difficultyFactor = DIFFICULTY_DEGRADATION_FACTOR[knowledge.difficulty] ?? 1.0;
  const ruleFactor = 1 + knowledge.relatedRules.length * 0.05;
  const base = rankFactor * difficultyFactor * ruleFactor * 0.5;

  return Array.from({ length }, (_, i) => {
    const noise = ((knowledge.code.charCodeAt(i % knowledge.code.length) % 10) - 5) * 0.005;
    return base + template.degradationRatePerMonth * i + noise;
  });
}

/** Estimates confidence from template base and knowledge signals. */
export function estimateConfidence(
  knowledge: EngineeringKnowledge,
  template: PredictionTemplate
): number {
  const rankBoost = (knowledge.rankScore ?? 50) * 0.2;
  const ruleBoost = Math.min(knowledge.relatedRules.length * 3, 15);
  const findingBoost = Math.min(knowledge.relatedFindings.length * 2, 10);

  const raw = template.baseConfidence + rankBoost * 0.3 + ruleBoost + findingBoost;
  return Math.round(clamp(raw, 10, 95) * 100) / 100;
}

/** Estimates probability using the template's deterministic model. */
export function estimateProbability(
  knowledge: EngineeringKnowledge,
  template: PredictionTemplate,
  slope: number,
  currentSignal: number
): number {
  let probability = template.baseProbability;

  switch (template.model) {
    case "SLOPE":
      probability += slope * 100;
      break;
    case "DEGRADATION_RATE":
      probability += template.degradationRatePerMonth * 200;
      break;
    case "THRESHOLD_CROSSING": {
      const threshold = template.thresholdValue ?? 0.8;
      const proximity = currentSignal / threshold;
      probability += proximity * 30;
      break;
    }
    case "MOVING_AVERAGE":
    case "ROLLING_AVERAGE":
      probability += currentSignal * 40;
      break;
  }

  const difficultyFactor = DIFFICULTY_DEGRADATION_FACTOR[knowledge.difficulty] ?? 1.0;
  probability *= difficultyFactor;

  return Math.round(clamp(probability, 5, 99) * 100) / 100;
}

export const confidenceEstimator = {
  deriveSignal: deriveSignalSeries,
  estimate: estimateConfidence,
  probability: estimateProbability,
};
