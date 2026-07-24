/**
 * Engineering Opportunity Engine — core type contracts.
 * Proactive optimization layer — no engineering calculations.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { OperationalPriorityResult } from "../operational-priority";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type {
  BoilerHealthTimelineResult,
  HealthForecast,
} from "@/features/engineering-health/history/types";
import type { EngineeringSignal } from "@/shared/signals";

export type OpportunityStatus = "NONE" | "LOW" | "MEDIUM" | "HIGH" | "EXCELLENT";

export type OpportunityCategory =
  | "fuel-optimization"
  | "steam-optimization"
  | "water-optimization"
  | "chemical-optimization"
  | "combustion-optimization"
  | "feedwater-optimization"
  | "water-treatment-optimization"
  | "reliability-improvement"
  | "availability-improvement"
  | "maintenance-optimization"
  | "capacity-improvement"
  | "efficiency-improvement";

export type OpportunityOwner =
  | "Energy Engineer"
  | "Operator"
  | "Shift Leader"
  | "Maintenance"
  | "Utility Supervisor"
  | "Water Treatment"
  | "Reliability Engineer"
  | "Plant Manager";

export type ExecutionWindow =
  | "Today"
  | "Next Shift"
  | "This Week"
  | "Shutdown"
  | "Long Term";

export type BusinessValueCategory =
  | "fuel"
  | "steam"
  | "water"
  | "chemical"
  | "maintenance"
  | "production"
  | "availability"
  | "reliability";

export type OpportunityItem = {
  id: string;
  title: string;
  category: OpportunityCategory;
  discipline: string;
  description: string;
  reason: string;
  potentialSaving: string | null;
  businessValue: BusinessImpactEstimate | null;
  confidence: number;
  estimatedROI: string | null;
  recommendedAction: string;
  owner: OpportunityOwner;
  executionWindow: ExecutionWindow;
  relatedKPIs: string[];
  relatedCapabilities: string[];
  relatedSignals: string[];
  relatedEvidence: string[];
  opportunityScore: number;
  mergedFrom?: string[];
};

export type OwnerAssignment = {
  itemId: string;
  title: string;
  owner: OpportunityOwner;
  executionWindow: ExecutionWindow;
  category: OpportunityCategory;
};

export type EstimatedBusinessValue = {
  totalAnnualProjection: number | null;
  totalMonthlyProjection: number | null;
  currency: string;
  summary: string;
  categories: BusinessValueCategory[];
};

export type OpportunityExecutiveSummary = {
  headline: string;
  narrative: string;
  largestOpportunity: string;
  recommendedTiming: string;
  opportunityStatus: OpportunityStatus;
};

export type OpportunityAiMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  rankingTrace: string[];
  mergeTrace: string[];
  weightTrace: string[];
};

export type OpportunityHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  opportunityCount: number;
  opportunityStatus: OpportunityStatus;
};

export type OpportunityDigitalTwinMetadata = {
  assetContext: string | null;
  optimizationDisciplines: string[];
  stableCapabilityCount: number;
};

export type OpportunityPlannerMetadata = {
  plannerReady: boolean;
  optimizationCount: number;
  shutdownCandidates: number;
  estimatedPaybackSummary: string;
};

export type NormalizedOpportunityContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  healthScore: number;
  healthStatus: string;
  healthConfidence: number;
  trendDirection: string;
  forecastStatus: string;
  operationalStatus: string;
  stableDisciplineCount: number;
  healthyCapabilityCount: number;
  maxOpportunityFromPriority: string | null;
};

export type EngineeringOpportunityResult = {
  equipmentId: string;
  boilerName: string;
  overallOpportunityStatus: OpportunityStatus;
  topOpportunity: OpportunityItem | null;
  opportunityQueue: OpportunityItem[];
  fuelSavingOpportunities: OpportunityItem[];
  steamSavingOpportunities: OpportunityItem[];
  waterSavingOpportunities: OpportunityItem[];
  chemicalSavingOpportunities: OpportunityItem[];
  maintenanceOpportunities: OpportunityItem[];
  availabilityOpportunities: OpportunityItem[];
  reliabilityOpportunities: OpportunityItem[];
  futureOptimization: OpportunityItem[];
  estimatedBusinessValue: EstimatedBusinessValue;
  confidence: number;
  ownerAssignments: OwnerAssignment[];
  executiveSummary: OpportunityExecutiveSummary;
  generatedAt: string;
  historianMetadata: OpportunityHistorianMetadata;
  digitalTwinMetadata: OpportunityDigitalTwinMetadata;
  plannerMetadata: OpportunityPlannerMetadata;
  aiMetadata: OpportunityAiMetadata;
};

export type TimelineResult = BoilerHealthTimelineResult;
export type ForecastResult = HealthForecast;

export type EngineeringOpportunityInput = {
  boilerHealth: BoilerHealthResult;
  operationalPriority?: OperationalPriorityResult;
  recommendations: EngineeringRecommendation[];
  rootCauseReasoning?: RootCauseReasoningResult;
  crossDisciplineCorrelation?: CrossDisciplineCorrelationResult;
  timeline?: TimelineResult;
  forecast?: ForecastResult;
  businessImpacts?: BusinessImpactEstimate[];
  signals?: EngineeringSignal[];
  plantId?: string;
  snapshotId?: string;
};

export type OpportunityScoreWeights = {
  potentialSaving: number;
  businessValue: number;
  engineeringConfidence: number;
  executionDifficulty: number;
  operationalRisk: number;
  implementationCost: number;
  paybackPotential: number;
  healthStability: number;
  timelineStability: number;
  forecastStability: number;
};

export type OpportunityMergeGroup = {
  id: string;
  mergedTitle: string;
  mergedDescription: string;
  mergedAction: string;
  category: OpportunityCategory;
  disciplines: string[];
  matchKeywords: string[];
  primaryDiscipline: string;
  businessCategory: BusinessValueCategory;
  /** Only match when these stability keywords present (not crisis). */
  stabilityKeywords: string[];
};

export type OpportunityOwnerRule = {
  id: string;
  categories: OpportunityCategory[];
  disciplines: string[];
  matchKeywords: string[];
  owner: OpportunityOwner;
};

export type ExecutionWindowRule = {
  id: string;
  category: OpportunityCategory;
  scoreMin: number;
  executionWindow: ExecutionWindow;
};

export type OpportunityRegistryEntry = {
  id: string;
  title: string;
  category: OpportunityCategory;
  discipline: string;
  description: string;
  recommendedAction: string;
  matchKeywords: string[];
  requiredHealthMin: number;
  relatedKPIs: string[];
  relatedCapabilities: string[];
  potentialSavingTemplate: string;
  roiTemplate: string;
};
