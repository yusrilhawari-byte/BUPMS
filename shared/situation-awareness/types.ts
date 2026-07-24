/**
 * Situation Awareness Engine — core type contracts.
 * Interprets deterministic decision outputs only — no calculations.
 */

import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { ExecutiveDecisionCard } from "../executive-decision-card";
import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type {
  BoilerHealthTimelineResult,
  HealthForecast,
} from "@/features/engineering-health/history/types";
import type { EngineeringSignal } from "@/shared/signals";

export type OverallSituation =
  | "Stable"
  | "Stable With Opportunity"
  | "Attention Required"
  | "Degrading"
  | "Recovering"
  | "High Risk"
  | "Critical"
  | "Emergency";

export type AwarenessLevel = "LOW" | "MEDIUM" | "HIGH" | "VERY HIGH";

export type StabilityLevel =
  | "stable"
  | "mostly-stable"
  | "unstable"
  | "volatile";

export type SituationRiskLevel =
  | "low"
  | "medium"
  | "high"
  | "critical";

export type UrgencyLevel =
  | "none"
  | "low"
  | "medium"
  | "high"
  | "immediate";

export type SystemStatus = {
  id: string;
  label: string;
  score: number;
  status: string;
};

export type AttentionArea = {
  id: string;
  label: string;
  reason: string;
  source: "health" | "priority" | "signal" | "correlation" | "forecast";
  severity: "low" | "medium" | "high" | "critical";
};

export type SituationBusinessImpact = {
  summary: string;
  primaryCategory: string | null;
  currency: string;
};

export type SituationAiMetadata = {
  assumptions: string[];
  interpretationTrace: string[];
  situationRuleId: string | null;
  awarenessRuleId: string | null;
  sourceModules: string[];
};

export type SituationHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  overallSituation: OverallSituation;
  awarenessLevel: AwarenessLevel;
  riskLevel: SituationRiskLevel;
};

export type SituationPlannerMetadata = {
  plannerReady: boolean;
  shiftActionRequired: boolean;
  todayFocusCount: number;
  monitoringCount: number;
};

export type SituationDigitalTwinMetadata = {
  assetContext: string | null;
  criticalSystemCount: number;
  positiveSystemCount: number;
  signalCount: number;
};

export type NormalizedSituationContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  executiveStatus: string;
  operationalStatus: string;
  opportunityStatus: string;
  healthScore: number;
  healthStatus: string;
  trendDirection: string;
  trendLabel: string;
  forecastStatus: string;
  forecastInterpretation: string;
  topPriority: string | null;
  topOpportunity: string | null;
  topRisk: string | null;
  topRootCause: string | null;
  recommendedTodayAction: string | null;
  recommendedOwner: string | null;
  actionWindow: string | null;
  executiveHeadline: string;
  executiveSummary: string;
  confidence: number;
  signalCount: number;
  criticalSignalCount: number;
  highSignalCount: number;
  correlationFindingCount: number;
  requiresImmediateAction: boolean;
};

export type SituationAwarenessResult = {
  equipmentId: string;
  boilerName: string;
  overallSituation: OverallSituation;
  awarenessLevel: AwarenessLevel;
  stability: StabilityLevel;
  riskLevel: SituationRiskLevel;
  urgency: UrgencyLevel;
  attentionArea: AttentionArea[];
  criticalSystems: SystemStatus[];
  positiveSystems: SystemStatus[];
  degradingSystems: SystemStatus[];
  recoveringSystems: SystemStatus[];
  todayFocus: string | null;
  shiftFocus: string | null;
  executiveHeadline: string;
  executiveSummary: string;
  confidence: number;
  businessImpact: SituationBusinessImpact;
  recommendedAttention: string[];
  recommendedMonitoring: string[];
  keySignals: string[];
  generatedAt: string;
  historianMetadata: SituationHistorianMetadata;
  plannerMetadata: SituationPlannerMetadata;
  digitalTwinMetadata: SituationDigitalTwinMetadata;
  aiMetadata: SituationAiMetadata;
};

export type TimelineResult = BoilerHealthTimelineResult;
export type ForecastResult = HealthForecast;

export type SituationAwarenessInput = {
  executiveDecisionCard: ExecutiveDecisionCard;
  operationalPriority: OperationalPriorityResult;
  engineeringOpportunity: EngineeringOpportunityResult;
  boilerHealth: BoilerHealthResult;
  timeline?: TimelineResult;
  forecast?: ForecastResult;
  signals?: EngineeringSignal[];
  crossDisciplineCorrelation?: CrossDisciplineCorrelationResult;
  plantId?: string;
  snapshotId?: string;
};

export type SituationRule = {
  id: string;
  executiveStatuses: string[];
  operationalStatuses: string[];
  trendDirections: string[];
  forecastStatuses: string[];
  requiresImmediateAction: boolean | "*";
  hasOpportunity: boolean | "*";
  overallSituation: OverallSituation;
  priority: number;
};

export type AwarenessLevelRule = {
  id: string;
  overallSituations: OverallSituation[];
  riskLevels: SituationRiskLevel[];
  urgencyLevels: UrgencyLevel[];
  awarenessLevel: AwarenessLevel;
  priority: number;
};

export type StabilityRule = {
  id: string;
  trendDirections: string[];
  forecastStatuses: string[];
  healthStatuses: string[];
  stability: StabilityLevel;
  priority: number;
};

export type UrgencyRule = {
  id: string;
  operationalStatuses: string[];
  priorityLevels: string[];
  actionCategories: string[];
  urgency: UrgencyLevel;
  priority: number;
};
