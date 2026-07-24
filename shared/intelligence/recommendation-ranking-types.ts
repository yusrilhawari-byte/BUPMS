/**
 * Recommendation ranking foundation interfaces.
 * Contracts only — no ranking engine implementation.
 */

export type RecommendationBenefit = {
  type: "efficiency" | "cost" | "reliability" | "safety" | "compliance" | "other";
  description: string;
  estimatedMagnitude?: string;
  unit?: string;
};

export type ImplementationDifficulty =
  | "low"
  | "medium"
  | "high"
  | "critical-path";

export type PriorityScore = {
  score: number;
  factors: {
    benefit: number;
    difficulty: number;
    confidence: number;
    urgency: number;
  };
  explanation: string;
};

export type RankedRecommendation = {
  id: string;
  action: string;
  benefits: RecommendationBenefit[];
  difficulty: ImplementationDifficulty;
  priorityScore: PriorityScore;
  rank: number;
  estimatedTime?: string;
  requiredSkill?: string;
};

export type RecommendationRanking = {
  recommendations: RankedRecommendation[];
  topRecommendationId: string | null;
  summary: string;
};

export type RecommendationRankingProvider = {
  id: string;
  title: string;
  supportedCapabilityIds: string[];
  /** Future: returns ranked recommendations */
  provide?: (capabilityIds: string[]) => RecommendationRanking | null;
};
