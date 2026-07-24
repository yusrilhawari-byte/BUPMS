import type {
  EngineeringPrediction,
  PredictionRankingInput,
  PredictionRiskLevel,
} from "@/features/engineering-prediction/types/prediction.types";
import { PREDICTION_RANK_WEIGHTS, RISK_LEVEL_SCORE } from "@/features/engineering-prediction/constants/prediction-config";
import { computeImpactScore } from "@/features/engineering-prediction/estimators/impact.estimator";

/** Computes rank score: Probability × Impact × Confidence × Urgency (weighted). */
export function computePredictionRankScore(input: PredictionRankingInput): number {
  const score =
    input.probability * PREDICTION_RANK_WEIGHTS.probability +
    input.impact * PREDICTION_RANK_WEIGHTS.impact +
    input.confidence * PREDICTION_RANK_WEIGHTS.confidence +
    input.urgency * PREDICTION_RANK_WEIGHTS.urgency;

  return Math.round(score * 100) / 100;
}

/** Ranks predictions by rank score descending. */
export function rankPredictions(predictions: EngineeringPrediction[]): EngineeringPrediction[] {
  return [...predictions]
    .map((pred) => ({
      ...pred,
      rankScore: computePredictionRankScore({
        probability: pred.probability,
        impact: computeImpactScore(pred.estimatedLoss),
        confidence: pred.confidence,
        urgency: RISK_LEVEL_SCORE[pred.riskLevel],
      }),
    }))
    .sort((a, b) => (b.rankScore ?? 0) - (a.rankScore ?? 0));
}

/** Counts predictions by risk level. */
export function countByRiskLevel(
  predictions: EngineeringPrediction[],
  level: PredictionRiskLevel
): number {
  return predictions.filter((p) => p.riskLevel === level).length;
}

export const predictionRankingEngine = {
  rank: rankPredictions,
  score: computePredictionRankScore,
  countByLevel: countByRiskLevel,
};
