/**
 * Recommendation Feedback Loop — core type contracts.
 * Foundation only — no database, no AI, no UI.
 */

import type { CostProjection } from "../business/cost-types";
import type { BusinessImpactEstimate } from "../business/impact-types";
import type { SavingProjection } from "../business/saving-types";
import type { RecommendationDiscipline } from "../recommendations/recommendation";

/** Lifecycle status of a recommendation from generation through verification. */
export type RecommendationLifecycleStatus =
  | "generated"
  | "accepted"
  | "planned"
  | "scheduled"
  | "executing"
  | "completed"
  | "verified"
  | "rejected"
  | "expired";

/** Measured effectiveness after execution — metadata classification only. */
export type RecommendationEffectiveness =
  | "unknown"
  | "very-low"
  | "low"
  | "medium"
  | "high"
  | "very-high";

/** Engineering outcome after recommendation execution. */
export type EngineeringFeedbackResult = {
  outcome: "improved" | "unchanged" | "degraded" | "unknown";
  summary: string;
  /** KPI ids from shared/kpi that improved or degraded. */
  relatedKpiIds?: string[];
  confidence: number;
  isPlaceholder: boolean;
};

/** Business outcome after recommendation execution. */
export type BusinessFeedbackResult = {
  outcome: "positive" | "neutral" | "negative" | "unknown";
  summary: string;
  /** Actual measured impact — reuses shared/business contract. */
  actualImpact: BusinessImpactEstimate | null;
  isPlaceholder: boolean;
};

/** Platform capability flags for downstream integrations. */
export type FeedbackCapabilityMetadata = {
  historianReady: boolean;
  plannerReady: boolean;
  workOrderReady: boolean;
  cmmsReady: boolean;
  erpReady: boolean;
  aiLearningReady: boolean;
};

/**
 * Central recommendation feedback record.
 * Records execution status and engineering/business outcomes.
 */
export type RecommendationFeedback = {
  id: string;
  recommendationId: string;
  equipmentId: string;
  discipline: RecommendationDiscipline;
  status: RecommendationLifecycleStatus;
  executionDate: string | null;
  completedBy: string | null;
  /** Estimated benefit — reuses shared/business SavingProjection. */
  estimatedBenefit: SavingProjection | null;
  /** Actual measured benefit after execution. */
  actualBenefit: SavingProjection | null;
  /** Estimated execution cost — reuses shared/business CostProjection. */
  estimatedCost: CostProjection | null;
  /** Actual execution cost. */
  actualCost: CostProjection | null;
  estimatedDuration: string | null;
  actualDuration: string | null;
  engineeringResult: EngineeringFeedbackResult | null;
  businessResult: BusinessFeedbackResult | null;
  effectiveness: RecommendationEffectiveness;
  notes: string | null;
  metadata: FeedbackCapabilityMetadata;
  createdAt: string;
  updatedAt: string;
};

export type CreateFeedbackInput = {
  recommendationId: string;
  equipmentId: string;
  discipline: RecommendationDiscipline;
  status?: RecommendationLifecycleStatus;
  executionDate?: string | null;
  completedBy?: string | null;
  estimatedBenefit?: SavingProjection | null;
  actualBenefit?: SavingProjection | null;
  estimatedCost?: CostProjection | null;
  actualCost?: CostProjection | null;
  estimatedDuration?: string | null;
  actualDuration?: string | null;
  engineeringResult?: EngineeringFeedbackResult | null;
  businessResult?: BusinessFeedbackResult | null;
  effectiveness?: RecommendationEffectiveness;
  notes?: string | null;
  metadata?: Partial<FeedbackCapabilityMetadata>;
};

export type UpdateFeedbackInput = Partial<
  Omit<RecommendationFeedback, "id" | "recommendationId" | "createdAt">
>;

export type FeedbackAnalyticsResult = {
  totalRecords: number;
  completionRate: number;
  averageExecutionTimeMinutes: number | null;
  averageEffectivenessScore: number | null;
  dominantEffectiveness: RecommendationEffectiveness;
  totalEstimatedBusinessBenefit: number | null;
  totalActualBusinessBenefit: number | null;
  businessBenefitRealizationRate: number | null;
  engineeringImprovementRate: number | null;
  currency: string;
};

export type MissionControlFeedbackView = {
  completedActions: RecommendationFeedback[];
  pendingActions: RecommendationFeedback[];
  rejectedActions: RecommendationFeedback[];
  delayedActions: RecommendationFeedback[];
  mostEffectiveActions: RecommendationFeedback[];
};

export type FeedbackFilter = {
  equipmentId?: string;
  discipline?: RecommendationDiscipline;
  status?: RecommendationLifecycleStatus | RecommendationLifecycleStatus[];
  effectiveness?: RecommendationEffectiveness;
  recommendationId?: string;
};
