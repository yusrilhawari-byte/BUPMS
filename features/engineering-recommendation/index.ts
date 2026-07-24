// Types
export type {
  RecommendationPriority,
  RecommendationCategory,
  ActionPlanCategory,
  RecommendationDifficulty,
  BenefitEstimate,
  ActionPlan,
  Recommendation,
  RecommendationReport,
  RecommendationTemplate,
  RankingInput,
} from "@/features/engineering-recommendation/types";

// Constants
export {
  PRIORITY_WEIGHT,
  URGENCY_TO_ACTION_PLAN,
  SEVERITY_TO_PRIORITY,
  RANKING_WEIGHTS,
  URGENCY_SCORE,
  IMPACT_SCORE,
  MAX_RECOMMENDATION_SUMMARY_LINES,
} from "@/features/engineering-recommendation/constants";

// Shared
export {
  validateFindingReportInput,
  highestPriority,
  average,
  clamp,
} from "@/features/engineering-recommendation/shared";

// Estimators
export {
  estimateBenefits,
  estimateCostSaving,
  estimateTotalAnnualSaving,
  benefitEstimator,
} from "@/features/engineering-recommendation/estimators/benefit.estimator";

// Ranking
export {
  computeRankScore,
  rankRecommendations,
  mapUrgencyToActionPlan,
  rankingEngine,
} from "@/features/engineering-recommendation/ranking/ranking.engine";

// Planner
export {
  buildActionPlan,
  buildActionPlanWithCategory,
  actionPlanBuilder,
} from "@/features/engineering-recommendation/planner/action-plan.builder";

// Builders
export {
  buildRecommendation,
  buildRecommendationsFromFindings,
  recommendationBuilder,
} from "@/features/engineering-recommendation/builders/recommendation.builder";

export { buildRecommendationReport } from "@/features/engineering-recommendation/builders/recommendation-report.builder";

// Registry
export {
  RecommendationRegistry,
  recommendationRegistry,
} from "@/features/engineering-recommendation/registry/recommendation-registry";

export { SEED_RECOMMENDATION_TEMPLATES } from "@/features/engineering-recommendation/registry/seed-recommendations";

// Services
export {
  RecommendationService,
  recommendationService,
  buildRecommendationReportFromFindings,
} from "@/features/engineering-recommendation/services/recommendation.service";
