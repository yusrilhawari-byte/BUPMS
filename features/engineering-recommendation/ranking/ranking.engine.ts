import type {
  ActionPlan,
  ActionPlanCategory,
  RankingInput,
  Recommendation,
} from "@/features/engineering-recommendation/types/recommendation.types";
import type { UrgencyCategory } from "@/features/engineering-finding/types/finding.types";
import {
  IMPACT_SCORE,
  PRIORITY_WEIGHT,
  RANKING_WEIGHTS,
  URGENCY_SCORE,
  URGENCY_TO_ACTION_PLAN,
} from "@/features/engineering-recommendation/constants/recommendation-config";
import { clamp } from "@/features/engineering-recommendation/shared/validation.helper";

/** Computes rank score from multiple factors. */
export function computeRankScore(input: RankingInput): number {
  const priorityScore = PRIORITY_WEIGHT[input.priority];
  const urgencyScore = URGENCY_SCORE[input.urgency];
  const impactScore = IMPACT_SCORE[input.impactLevel] ?? 25;
  const savingScore = clamp(input.estimatedSaving / 1000, 0, 100);
  const confidenceScore = input.confidence;

  const score =
    priorityScore * RANKING_WEIGHTS.priority +
    confidenceScore * RANKING_WEIGHTS.confidence +
    savingScore * RANKING_WEIGHTS.saving +
    urgencyScore * RANKING_WEIGHTS.urgency +
    impactScore * RANKING_WEIGHTS.impact;

  return Math.round(score * 100) / 100;
}

/** Ranks recommendations by rank score descending. */
export function rankRecommendations(recommendations: Recommendation[]): Recommendation[] {
  return [...recommendations]
    .map((rec) => ({
      ...rec,
      rankScore: computeRankScore({
        priority: rec.priority,
        confidence: rec.confidence,
        estimatedSaving: rec.estimatedSaving,
        urgency: rec.actionPlan.category,
        impactLevel: rec.metadata?.impactLevel as string ?? "MEDIUM",
      }),
    }))
    .sort((a, b) => (b.rankScore ?? 0) - (a.rankScore ?? 0));
}

/** Maps finding urgency to action plan category. */
export function mapUrgencyToActionPlan(urgency: UrgencyCategory): ActionPlanCategory {
  return URGENCY_TO_ACTION_PLAN[urgency];
}

export const rankingEngine = {
  name: "ranking-engine",
  rank: rankRecommendations,
  score: computeRankScore,
};
