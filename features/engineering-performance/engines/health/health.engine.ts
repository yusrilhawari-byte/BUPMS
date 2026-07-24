import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type { HealthCategory } from "@/features/engineering-performance/types/performance.types";
import {
  averageScore,
  clampScore,
  scoreToHealthCategory,
  statusToScore,
} from "@/features/engineering-performance/shared/score.helper";

export type HealthScoreResult = {
  healthScore: number;
  healthCategory: HealthCategory;
  componentScores: Array<{ formulaName: string; score: number; status: string }>;
};

/**
 * Computes health score (0–100) from CalculationResult statuses.
 * Does not recalculate engineering formulas.
 */
export function computeHealthScore(results: CalculationResult[]): HealthScoreResult {
  if (results.length === 0) {
    return {
      healthScore: 0,
      healthCategory: "Critical",
      componentScores: [],
    };
  }

  const componentScores = results.map((result) => ({
    formulaName: result.formulaName,
    score: statusToScore(result.status),
    status: result.status,
  }));

  const rawScore = averageScore(componentScores.map((c) => c.score));
  const healthScore = clampScore(rawScore, 0, 100);

  return {
    healthScore,
    healthCategory: scoreToHealthCategory(healthScore),
    componentScores,
  };
}

export const healthEngine = {
  name: "health-engine",
  compute: computeHealthScore,
};
