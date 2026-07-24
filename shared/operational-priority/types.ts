/**
 * Operational Priority Engine — core type contracts.
 * Deterministic operational decision layer — no engineering calculations.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type {
  BoilerHealthTimelineResult,
  HealthForecast,
} from "@/features/engineering-health/history/types";
import type { EngineeringSignal } from "@/shared/signals";

export type OperationalStatus =
  | "NORMAL"
  | "ATTENTION"
  | "WARNING"
  | "HIGH RISK"
  | "CRITICAL";

export type OperationalPriorityLevel =
  | "P1"
  | "P2"
  | "P3"
  | "P4"
  | "P5"
  | "P6";

export type OperationalPriorityCategory =
  | "immediate"
  | "today"
  | "next-shift"
  | "maintenance"
  | "observe"
  | "future-improvement";

export type OperationalRiskLevel = "low" | "medium" | "high" | "critical";

export type BusinessPriorityCategory =
  | "production"
  | "fuel"
  | "steam"
  | "water"
  | "chemical"
  | "maintenance"
  | "availability"
  | "reliability"
  | "safety";

export type OperationalOwner =
  | "Operator"
  | "Shift Leader"
  | "Utility Supervisor"
  | "Maintenance"
  | "Instrumentation"
  | "Water Treatment"
  | "Reliability Engineer"
  | "Energy Engineer"
  | "Plant Manager";

export type ActionWindow =
  | "Immediate"
  | "Within 2 Hours"
  | "Today"
  | "Next Shift"
  | "This Week"
  | "Shutdown"
  | "Long Term";

export type OperationalQueueItem = {
  id: string;
  title: string;
  priority: OperationalPriorityLevel;
  discipline: string;
  category: OperationalPriorityCategory;
  description: string;
  reason: string;
  businessImpact: BusinessImpactEstimate | null;
  riskLevel: OperationalRiskLevel;
  confidence: number;
  recommendedAction: string;
  estimatedDuration: string | null;
  requiredSkill: string;
  owner: OperationalOwner;
  targetWindow: ActionWindow;
  relatedKPIs: string[];
  relatedCapabilities: string[];
  relatedSignals: string[];
  relatedEvidence: string[];
  priorityScore: number;
  mergedFrom?: string[];
};

export type OwnerAssignment = {
  itemId: string;
  title: string;
  owner: OperationalOwner;
  targetWindow: ActionWindow;
  priority: OperationalPriorityLevel;
};

export type BusinessPrioritySummary = {
  primaryCategory: BusinessPriorityCategory;
  categories: BusinessPriorityCategory[];
  summary: string;
  totalDailyImpact: number | null;
  currency: string;
};

export type OperationalExecutiveSummary = {
  headline: string;
  narrative: string;
  primaryIssue: string;
  recommendedFocus: string;
  operationalStatus: OperationalStatus;
};

export type OperationalAiMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  rankingTrace: string[];
  mergeTrace: string[];
  weightTrace: string[];
};

export type OperationalHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  queueSize: number;
  operationalStatus: OperationalStatus;
};

export type OperationalDigitalTwinMetadata = {
  assetContext: string | null;
  affectedDisciplines: string[];
  prioritySignalCount: number;
};

export type OperationalPlannerMetadata = {
  plannerReady: boolean;
  immediateCount: number;
  todayCount: number;
  maintenanceCount: number;
  estimatedTotalDuration: string;
};

export type NormalizedOperationalContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  healthScore: number;
  healthStatus: string;
  healthConfidence: number;
  trendDirection: string;
  trendDeltaPercent: number;
  forecastStatus: string;
  forecastConfidence: number;
  highestRiskCategory: string;
  highestRiskLevel: string;
  rootCause: string;
  correlationFindingCount: number;
  signalCount: number;
  maxSignalSeverity: string;
  businessImpactSummary: string;
};

export type OperationalPriorityResult = {
  equipmentId: string;
  boilerName: string;
  overallOperationalStatus: OperationalStatus;
  priorityQueue: OperationalQueueItem[];
  topPriority: OperationalQueueItem | null;
  topOpportunity: OperationalQueueItem | null;
  topRisk: OperationalQueueItem | null;
  todayActions: OperationalQueueItem[];
  nextShiftActions: OperationalQueueItem[];
  maintenanceActions: OperationalQueueItem[];
  observeItems: OperationalQueueItem[];
  futureImprovement: OperationalQueueItem[];
  executiveSummary: OperationalExecutiveSummary;
  confidence: number;
  ownerAssignments: OwnerAssignment[];
  businessPriority: BusinessPrioritySummary;
  generatedAt: string;
  historianMetadata: OperationalHistorianMetadata;
  digitalTwinMetadata: OperationalDigitalTwinMetadata;
  plannerMetadata: OperationalPlannerMetadata;
  aiMetadata: OperationalAiMetadata;
};

/** Alias for timeline input — consumes BoilerHealthTimelineResult. */
export type TimelineResult = BoilerHealthTimelineResult;

/** Alias for forecast input — consumes HealthForecast from timeline. */
export type ForecastResult = HealthForecast;

export type OperationalPriorityInput = {
  boilerHealth: BoilerHealthResult;
  recommendations: EngineeringRecommendation[];
  rootCauseReasoning?: RootCauseReasoningResult;
  crossDisciplineCorrelation?: CrossDisciplineCorrelationResult;
  businessImpacts?: BusinessImpactEstimate[];
  timeline?: TimelineResult;
  forecast?: ForecastResult;
  signals?: EngineeringSignal[];
  plantId?: string;
  snapshotId?: string;
};

export type RankingFactorWeights = {
  engineeringRisk: number;
  businessImpact: number;
  confidence: number;
  timelineTrend: number;
  forecastSeverity: number;
  healthScore: number;
  signalSeverity: number;
  supportingDisciplines: number;
};

export type OperationalMergeGroup = {
  id: string;
  mergedTitle: string;
  mergedDescription: string;
  mergedAction: string;
  disciplines: string[];
  matchKeywords: string[];
  primaryDiscipline: string;
  requiredSkill: string;
  businessCategory: BusinessPriorityCategory;
};

export type OwnerAssignmentRule = {
  id: string;
  priorityLevels: OperationalPriorityLevel[];
  disciplines: string[];
  matchKeywords: string[];
  owner: OperationalOwner;
  requiredSkill: string;
};

export type ActionWindowRule = {
  id: string;
  priorityLevel: OperationalPriorityLevel;
  riskLevel: OperationalRiskLevel;
  actionWindow: ActionWindow;
  estimatedDuration: string;
};
