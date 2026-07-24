import type { Timestamp } from "@/lib/core/types/common";

/** Recommendation priority level. */
export type RecommendationPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

/** Recommendation category. */
export type RecommendationCategory =
  | "combustion"
  | "boiler"
  | "heat-transfer"
  | "water"
  | "energy"
  | "steam"
  | "maintenance"
  | "operations"
  | "safety";

/** Action plan urgency category. */
export type ActionPlanCategory =
  | "IMMEDIATE"
  | "TODAY"
  | "THIS_WEEK"
  | "PLANNED"
  | "MONITOR";

/** Implementation difficulty. */
export type RecommendationDifficulty = "low" | "medium" | "high";

/** Benefit estimate output. */
export type BenefitEstimate = {
  fuelSavingPercent?: number;
  steamImprovementPercent?: number;
  energySavingKwh?: number;
  costSaving?: number;
  co2Reduction?: number;
  reliabilityImprovement?: string;
};

/** Structured action plan. */
export type ActionPlan = {
  category: ActionPlanCategory;
  steps: string[];
  estimatedDuration: string;
};

/** Engineering recommendation output. */
export type Recommendation = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: RecommendationCategory;
  priority: RecommendationPriority;
  confidence: number;
  estimatedImpact: string;
  estimatedSaving: number;
  estimatedCost: number;
  estimatedTime: string;
  difficulty: RecommendationDifficulty;
  requiredSkill: string;
  shutdownRequired: boolean;
  riskIfIgnored: string;
  benefits: BenefitEstimate;
  references: string[];
  knowledgeReference: string;
  findingReference: string;
  actionPlan: ActionPlan;
  rankScore?: number;
  metadata?: Record<string, unknown>;
};

/** Recommendation report output. */
export type RecommendationReport = {
  totalRecommendations: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  estimatedAnnualSaving: number;
  summary: string[];
  recommendations: Recommendation[];
  generatedAt: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Recommendation template in registry. */
export type RecommendationTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: RecommendationCategory;
  findingCodes: string[];
  defaultPriority: RecommendationPriority;
  confidenceWeight: number;
  estimatedImpact: string;
  estimatedSavingPercent: number;
  estimatedCost: number;
  estimatedTime: string;
  difficulty: RecommendationDifficulty;
  requiredSkill: string;
  shutdownRequired: boolean;
  riskIfIgnored: string;
  benefitTemplate: BenefitEstimate;
  references: string[];
  knowledgeReference: string;
  actionPlanSteps: string[];
  actionPlanDuration: string;
};

/** Ranking input for scoring. */
export type RankingInput = {
  priority: RecommendationPriority;
  confidence: number;
  estimatedSaving: number;
  urgency: ActionPlanCategory;
  impactLevel: string;
};
