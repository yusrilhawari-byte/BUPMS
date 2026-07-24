/**
 * Engineering Recommendation contracts.
 * Foundation only — no AI implementation.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";

import type { RecommendationExecutionCategory } from "./priority";

export type RecommendationDiscipline =
  | "combustion"
  | "feedwater"
  | "steam"
  | "water-treatment"
  | "energy"
  | "health-index"
  | "plant";

export type RecommendationSeverity =
  | "critical"
  | "high"
  | "medium"
  | "low"
  | "informational";

/** Future AI / historian / planner readiness — contracts only. */
export type RecommendationAiMetadata = {
  assumptions?: string[];
  formulaTrace?: string[];
  futureReasoning?: string | null;
};

export type RecommendationHistorianMetadata = {
  snapshotId?: string;
  timestamp?: string;
  plantId?: string;
  areaId?: string;
  boilerId?: string;
  equipmentId?: string;
  shift?: string;
  operator?: string;
};

/**
 * Central engineering recommendation definition.
 * Single source of truth for merger output and downstream consumers.
 */
export type EngineeringRecommendation = {
  id: string;
  discipline: RecommendationDiscipline;
  equipmentId: string;
  title: string;
  description: string;
  reason: string;
  severity: RecommendationSeverity;
  priority: RecommendationExecutionCategory;
  estimatedBusinessImpact: BusinessImpactEstimate | null;
  estimatedEngineeringRisk: RecommendationSeverity;
  estimatedDowntimeRisk: RecommendationSeverity;
  estimatedEnergySaving: string | null;
  estimatedCostSaving: string | null;
  estimatedProductionImpact: string | null;
  executionCategory: RecommendationExecutionCategory;
  estimatedDuration: string | null;
  relatedSignals: string[];
  relatedEvidence: string[];
  confidence: number;
  /** Deterministic ranking score — higher = more urgent. No AI. */
  rankingScore: number;
  /** Source discipline action text before merge. */
  sourceActions?: string[];
  /** Merged from multiple recommendations when deduplicated. */
  mergedFrom?: string[];
  aiMetadata?: RecommendationAiMetadata;
  historianMetadata?: RecommendationHistorianMetadata;
};

export type DisciplineRecommendationBundle = {
  disciplineId: RecommendationDiscipline;
  equipmentId: string;
  plantId?: string;
  areaId?: string;
  boilerId?: string;
  timestamp?: string;
  priority: string;
  primaryAction: string;
  secondaryActions: string[];
  rationale: string;
  confidence: number;
  overallStatus?: string;
  businessImpact?: BusinessImpactEstimate | null;
  relatedSignals?: string[];
  relatedEvidence?: string[];
  topFindings?: string[];
  capabilityActions?: Array<{
    capabilityId: string;
    title: string;
    action: string;
    observation?: string;
  }>;
  potentialSaving?: string | null;
  historianMetadata?: RecommendationHistorianMetadata;
};

export type RecommendationMergerInput = {
  equipmentId: string;
  plantId?: string;
  boilerId?: string;
  disciplines: DisciplineRecommendationBundle[];
  maxTopActions?: number;
};

export type ExecutiveRecommendationList = {
  topActions: EngineeringRecommendation[];
  topOpportunity: EngineeringRecommendation | null;
  highestRisk: EngineeringRecommendation | null;
  immediateActions: EngineeringRecommendation[];
  maintenanceActions: EngineeringRecommendation[];
  allRecommendations: EngineeringRecommendation[];
  mergedCount: number;
  deduplicatedCount: number;
};
