import type { Recommendation } from "@/features/engineering-recommendation/types/recommendation.types";
import type { EngineeringKnowledge } from "@/features/engineering-knowledge/types/knowledge.types";
import {
  KNOWLEDGE_RANK_WEIGHTS,
  REC_PRIORITY_SCORE,
} from "@/features/engineering-knowledge/constants/knowledge-config";

/** Computes rank score for a knowledge article given its source recommendation. */
export function computeKnowledgeRankScore(
  article: EngineeringKnowledge,
  recommendation?: Recommendation
): number {
  const priorityScore = recommendation
    ? REC_PRIORITY_SCORE[recommendation.priority] ?? 25
    : 25;

  const confidenceScore = recommendation?.confidence ?? 50;
  const relevanceScore = article.relatedRecommendations.length > 0 ? 80 : 40;
  const recencyScore = 70;

  const score =
    priorityScore * KNOWLEDGE_RANK_WEIGHTS.priority +
    confidenceScore * KNOWLEDGE_RANK_WEIGHTS.confidence +
    relevanceScore * KNOWLEDGE_RANK_WEIGHTS.relevance +
    recencyScore * KNOWLEDGE_RANK_WEIGHTS.recency;

  return Math.round(score * 100) / 100;
}

/** Ranks knowledge articles by rank score descending. */
export function rankKnowledge(
  articles: EngineeringKnowledge[],
  recommendations: Recommendation[]
): EngineeringKnowledge[] {
  const recMap = new Map(recommendations.map((r) => [r.code, r]));

  return [...articles]
    .map((article) => {
      const primaryRec = article.relatedRecommendations[0];
      const recommendation = primaryRec ? recMap.get(primaryRec) : undefined;
      return {
        ...article,
        rankScore: computeKnowledgeRankScore(article, recommendation),
      };
    })
    .sort((a, b) => (b.rankScore ?? 0) - (a.rankScore ?? 0));
}

export const knowledgeRankingEngine = {
  rank: rankKnowledge,
  score: computeKnowledgeRankScore,
};
