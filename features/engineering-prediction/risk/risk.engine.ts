import type { PredictionRiskLevel } from "@/features/engineering-prediction/types/prediction.types";
import { RISK_LEVEL_SCORE } from "@/features/engineering-prediction/constants/prediction-config";
import { scoreToRiskLevel } from "@/features/engineering-prediction/estimators/risk.estimator";

/** Aggregates risk across multiple predictions. */
export function aggregateRiskLevels(levels: PredictionRiskLevel[]): PredictionRiskLevel {
  if (levels.length === 0) return "LOW";

  const maxScore = Math.max(...levels.map((l) => RISK_LEVEL_SCORE[l]));
  const entry = Object.entries(RISK_LEVEL_SCORE).find(([, score]) => score === maxScore);
  return (entry?.[0] as PredictionRiskLevel) ?? "LOW";
}

/** Computes portfolio-level risk score from predictions. */
export function computePortfolioRiskScore(
  probabilities: number[],
  losses: number[]
): number {
  if (probabilities.length === 0) return 0;

  const weightedRisk = probabilities.reduce((sum, prob, i) => {
    const lossFactor = (losses[i] ?? 0) / 200000;
    return sum + prob * lossFactor;
  }, 0);

  return Math.round((weightedRisk / probabilities.length) * 100) / 100;
}

/** Classifies overall portfolio risk from score. */
export function classifyPortfolioRisk(score: number): PredictionRiskLevel {
  return scoreToRiskLevel(score);
}

export const riskEngine = {
  aggregate: aggregateRiskLevels,
  portfolioScore: computePortfolioRiskScore,
  classify: classifyPortfolioRisk,
};
