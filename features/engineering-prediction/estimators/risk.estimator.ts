import type {
  PredictionRiskLevel,
  PredictionTemplate,
} from "@/features/engineering-prediction/types/prediction.types";
import { RISK_LEVEL_SCORE } from "@/features/engineering-prediction/constants/prediction-config";
import { clamp } from "@/features/engineering-prediction/shared/validation.helper";

/** Maps composite risk score to risk level. */
export function scoreToRiskLevel(score: number): PredictionRiskLevel {
  if (score >= 80) return "CRITICAL";
  if (score >= 60) return "HIGH";
  if (score >= 35) return "MEDIUM";
  return "LOW";
}

/** Estimates risk level from probability, impact loss, and template defaults. */
export function estimateRiskLevel(
  probability: number,
  impactLoss: number,
  template: PredictionTemplate
): PredictionRiskLevel {
  const probabilityScore = probability;
  const impactScore = clamp((impactLoss / 200000) * 100, 0, 100);
  const templateScore = RISK_LEVEL_SCORE[template.defaultRiskLevel];

  const composite = probabilityScore * 0.4 + impactScore * 0.35 + templateScore * 0.25;
  return scoreToRiskLevel(composite);
}

/** Computes urgency factor from risk level and template urgency weight. */
export function computeUrgencyFactor(
  riskLevel: PredictionRiskLevel,
  template: PredictionTemplate
): number {
  const base = RISK_LEVEL_SCORE[riskLevel];
  return Math.round(clamp(base * template.urgencyWeight, 0, 100) * 100) / 100;
}

export const riskEstimator = {
  level: estimateRiskLevel,
  urgency: computeUrgencyFactor,
  scoreToLevel: scoreToRiskLevel,
};
