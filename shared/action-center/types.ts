/**
 * Action Center Engine — core type contracts.
 * Unified actionable work queue — no engineering calculations.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { ExecutiveDecisionCard } from "../executive-decision-card";
import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";
import type { DisciplineRecommendationBundle } from "../recommendations/recommendation";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { RiskRadarResult } from "../risk-radar";
import type { SituationAwarenessResult } from "../situation-awareness";
import type {
  BoilerHealthTimelineResult,
  HealthForecast,
} from "@/features/engineering-health/history/types";
import type { EngineeringSignal } from "@/shared/signals";

export type ActionCenterStatus =
  | "NORMAL"
  | "ACTIVE"
  | "HIGH LOAD"
  | "CRITICAL";

export type ActionType =
  | "Immediate"
  | "Today"
  | "Next Shift"
  | "Planned"
  | "Monitoring"
  | "Optimization"
  | "Inspection"
  | "Maintenance"
  | "Shutdown Preparation";

export type ExecutionWindow =
  | "Immediate"
  | "Today"
  | "Next Shift"
  | "This Week"
  | "Shutdown"
  | "Long Term";

export type ActionSource =
  | "priority"
  | "opportunity"
  | "risk-radar"
  | "situation"
  | "executive"
  | "recommendation"
  | "signal"
  | "monitoring";

export type ActionCenterItem = {
  id: string;
  title: string;
  description: string;
  actionType: ActionType;
  source: ActionSource;
  discipline: string;
  recommendedAction: string;
  owner: string;
  executionWindow: ExecutionWindow;
  rankScore: number;
  priority: string;
  businessImpact: BusinessImpactEstimate | null;
  relatedEvidence: string[];
  relatedSignals: string[];
  confidence: number;
  estimatedDuration: string | null;
  mergedFrom?: string[];
};

export type ActionOwnerAssignment = {
  itemId: string;
  title: string;
  owner: string;
  executionWindow: ExecutionWindow;
  actionType: ActionType;
};

export type ActionExecutionWindow = {
  window: ExecutionWindow;
  actionCount: number;
  topAction: string | null;
};

export type ActionBusinessSummary = {
  summary: string;
  currency: string;
  totalProjection: number | null;
};

export type ActionTimelineEntry = {
  window: ExecutionWindow;
  actionTitle: string;
  owner: string;
  actionType: ActionType;
};

export type ActionAiMetadata = {
  assumptions: string[];
  collectionTrace: string[];
  mergeTrace: string[];
  rankingTrace: string[];
  sourceModules: string[];
};

export type ActionHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  overallStatus: ActionCenterStatus;
  queueSize: number;
};

export type ActionPlannerMetadata = {
  plannerReady: boolean;
  cmmsReady: boolean;
  immediateCount: number;
  todayCount: number;
  maintenanceCount: number;
  workOrderCandidates: string[];
};

export type ActionDigitalTwinMetadata = {
  assetContext: string | null;
  actionDisciplines: string[];
  signalCount: number;
};

export type NormalizedActionContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  executiveStatus: string;
  operationalStatus: string;
  situation: string;
  riskLevel: string;
  executiveHeadline: string;
  executiveSummary: string;
  trendLabel: string;
  forecastInterpretation: string;
  confidence: number;
};

export type ActionCenterResult = {
  equipmentId: string;
  boilerName: string;
  overallStatus: ActionCenterStatus;
  actionQueue: ActionCenterItem[];
  topActions: ActionCenterItem[];
  todayActions: ActionCenterItem[];
  nextShiftActions: ActionCenterItem[];
  scheduledActions: ActionCenterItem[];
  monitoringActions: ActionCenterItem[];
  optimizationActions: ActionCenterItem[];
  ownerAssignments: ActionOwnerAssignment[];
  executionWindows: ActionExecutionWindow[];
  estimatedBusinessImpact: ActionBusinessSummary;
  estimatedRiskReduction: string | null;
  estimatedOpportunityGain: string | null;
  supportingEvidence: string[];
  supportingSignals: string[];
  supportingTimeline: string | null;
  supportingForecast: string | null;
  executiveHeadline: string;
  executiveSummary: string;
  confidence: number;
  actionTimeline: ActionTimelineEntry[];
  generatedAt: string;
  historianMetadata: ActionHistorianMetadata;
  plannerMetadata: ActionPlannerMetadata;
  digitalTwinMetadata: ActionDigitalTwinMetadata;
  aiMetadata: ActionAiMetadata;
};

export type TimelineResult = BoilerHealthTimelineResult;
export type ForecastResult = HealthForecast;

export type RecommendationBundle = {
  equipmentId: string;
  recommendations: EngineeringRecommendation[];
  disciplineBundles?: DisciplineRecommendationBundle[];
};

export type ActionCenterInput = {
  operationalPriority: OperationalPriorityResult;
  engineeringOpportunity: EngineeringOpportunityResult;
  riskRadar: RiskRadarResult;
  situationAwareness: SituationAwarenessResult;
  executiveDecisionCard: ExecutiveDecisionCard;
  recommendationBundle?: RecommendationBundle;
  signals?: EngineeringSignal[];
  timeline?: TimelineResult;
  forecast?: ForecastResult;
  plantId?: string;
  snapshotId?: string;
};

export type ActionMergeGroup = {
  id: string;
  mergedTitle: string;
  mergedDescription: string;
  mergedAction: string;
  matchKeywords: string[];
  primaryDiscipline: string;
  actionType: ActionType;
};

export type ActionOwnerRule = {
  id: string;
  actionTypes: ActionType[];
  disciplines: string[];
  matchKeywords: string[];
  owner: string;
};

export type ActionWindowRule = {
  id: string;
  actionType: ActionType;
  sourcePriority: string[];
  executionWindow: ExecutionWindow;
  priority: number;
};

export type ActionRankingWeights = {
  priorityScore: number;
  riskScore: number;
  opportunityScore: number;
  confidence: number;
  businessImpact: number;
  urgency: number;
};

export type ActionTypeMappingRule = {
  id: string;
  sourceCategories: string[];
  matchKeywords: string[];
  actionType: ActionType;
};
