import type {
  ActionPlanCategory,
  RecommendationPriority,
} from "@/features/engineering-recommendation/types/recommendation.types";
import type { UrgencyCategory } from "@/features/engineering-finding/types/finding.types";

/** Priority numeric weights for ranking. */
export const PRIORITY_WEIGHT: Record<RecommendationPriority, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Urgency to action plan category mapping. */
export const URGENCY_TO_ACTION_PLAN: Record<UrgencyCategory, ActionPlanCategory> = {
  IMMEDIATE: "IMMEDIATE",
  TODAY: "TODAY",
  THIS_WEEK: "THIS_WEEK",
  PLANNED: "PLANNED",
  MONITOR: "MONITOR",
};

/** Severity to recommendation priority mapping. */
export const SEVERITY_TO_PRIORITY: Record<string, RecommendationPriority> = {
  critical: "CRITICAL",
  high: "HIGH",
  medium: "MEDIUM",
  low: "LOW",
};

/** Base annual plant cost for saving estimation (placeholder). */
export const BASE_ANNUAL_ENERGY_COST = 1_000_000;

/** CO2 factor kg per kWh (placeholder). */
export const CO2_FACTOR_KG_PER_KWH = 0.5;

/** Ranking weight factors. */
export const RANKING_WEIGHTS = {
  priority: 0.3,
  confidence: 0.2,
  saving: 0.25,
  urgency: 0.15,
  impact: 0.1,
} as const;

/** Maximum summary lines. */
export const MAX_RECOMMENDATION_SUMMARY_LINES = 5;

/** Urgency numeric scores for ranking. */
export const URGENCY_SCORE: Record<ActionPlanCategory, number> = {
  IMMEDIATE: 100,
  TODAY: 80,
  THIS_WEEK: 60,
  PLANNED: 40,
  MONITOR: 20,
};

/** Impact level scores for ranking. */
export const IMPACT_SCORE: Record<string, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};
