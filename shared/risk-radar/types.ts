/**
 * Risk Radar Engine — core type contracts.
 * Predictive operational risk from deterministic outputs only.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { ExecutiveDecisionCard } from "../executive-decision-card";
import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { SituationAwarenessResult } from "../situation-awareness";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type {
  BoilerHealthTimelineResult,
  HealthForecast,
} from "@/features/engineering-health/history/types";
import type { EngineeringSignal } from "@/shared/signals";

export type RadarRiskLevel =
  | "Minimal"
  | "Low"
  | "Moderate"
  | "High"
  | "Very High"
  | "Critical";

export type RadarTimeWindow =
  | "Immediate"
  | "Today"
  | "Next Shift"
  | "24 Hours"
  | "3 Days"
  | "7 Days"
  | "30 Days";

export type RadarSeverity = "low" | "medium" | "high" | "critical";

export type RadarProbability = "unlikely" | "possible" | "likely" | "very-likely";

export type EmergingRisk = {
  id: string;
  title: string;
  description: string;
  source:
    | "priority"
    | "situation"
    | "root-cause"
    | "correlation"
    | "signal"
    | "timeline"
    | "forecast"
    | "health"
    | "executive";
  discipline: string;
  severity: RadarSeverity;
  probability: RadarProbability;
  riskLevel: RadarRiskLevel;
  businessImpact: BusinessImpactEstimate | null;
  estimatedWindow: RadarTimeWindow;
  recommendedOwner: string;
  recommendedAction: string;
  supportingSignals: string[];
  supportingDisciplines: string[];
  confidence: number;
  emergingScore: number;
  registryRuleId: string | null;
};

export type RiskTimelineEntry = {
  window: RadarTimeWindow;
  riskTitle: string;
  riskLevel: RadarRiskLevel;
  owner: string;
};

export type RiskBusinessImpact = {
  summary: string;
  currency: string;
  highestSeverity: string | null;
};

export type RiskAiMetadata = {
  assumptions: string[];
  interpretationTrace: string[];
  registryTrace: string[];
  sourceModules: string[];
};

export type RiskHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  riskLevel: RadarRiskLevel;
  emergingRiskCount: number;
};

export type RiskPlannerMetadata = {
  plannerReady: boolean;
  immediateRiskCount: number;
  inspectionCandidates: string[];
  estimatedWindow: RadarTimeWindow;
};

export type RiskDigitalTwinMetadata = {
  assetContext: string | null;
  affectedDisciplines: string[];
  signalCount: number;
  forecastStatus: string;
};

export type NormalizedRiskContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  healthScore: number;
  healthStatus: string;
  situation: string;
  situationRisk: string;
  awarenessLevel: string;
  operationalStatus: string;
  executiveStatus: string;
  trendDirection: string;
  trendLabel: string;
  forecastStatus: string;
  forecastInterpretation: string;
  topPriority: string | null;
  topRisk: string | null;
  topRootCause: string | null;
  executiveHeadline: string;
  confidence: number;
  signalCount: number;
  criticalSignalCount: number;
};

export type RiskRadarResult = {
  equipmentId: string;
  boilerName: string;
  overallRisk: string;
  riskLevel: RadarRiskLevel;
  emergingRisks: EmergingRisk[];
  highestRisk: EmergingRisk | null;
  topFiveRisks: EmergingRisk[];
  probability: RadarProbability;
  severity: RadarSeverity;
  businessImpact: RiskBusinessImpact;
  estimatedWindow: RadarTimeWindow;
  recommendedOwner: string | null;
  recommendedAction: string | null;
  monitoringItems: string[];
  supportingSignals: string[];
  supportingForecast: string | null;
  supportingTimeline: string | null;
  supportingDisciplines: string[];
  executiveNarrative: string;
  confidence: number;
  riskTimeline: RiskTimelineEntry[];
  generatedAt: string;
  historianMetadata: RiskHistorianMetadata;
  plannerMetadata: RiskPlannerMetadata;
  digitalTwinMetadata: RiskDigitalTwinMetadata;
  aiMetadata: RiskAiMetadata;
};

export type TimelineResult = BoilerHealthTimelineResult;
export type ForecastResult = HealthForecast;

export type RiskRadarInput = {
  boilerHealth: BoilerHealthResult;
  timeline?: TimelineResult;
  forecast?: ForecastResult;
  situationAwareness: SituationAwarenessResult;
  operationalPriority: OperationalPriorityResult;
  engineeringOpportunity?: EngineeringOpportunityResult;
  crossDisciplineCorrelation?: CrossDisciplineCorrelationResult;
  rootCauseReasoning?: RootCauseReasoningResult;
  executiveDecisionCard: ExecutiveDecisionCard;
  signals?: EngineeringSignal[];
  plantId?: string;
  snapshotId?: string;
};

export type RiskPatternRule = {
  id: string;
  matchKeywords: string[];
  sources: EmergingRisk["source"][];
  title: string;
  descriptionTemplate: string;
  baseSeverity: RadarSeverity;
  baseProbability: RadarProbability;
  discipline: string;
  timeWindow: RadarTimeWindow;
  monitoringTemplate: string;
};

export type SeverityMappingRule = {
  id: string;
  sourceSeverity: string;
  radarSeverity: RadarSeverity;
};

export type ProbabilityRule = {
  id: string;
  trendDirections: string[];
  forecastStatuses: string[];
  situationTypes: string[];
  probability: RadarProbability;
  priority: number;
};

export type TimeWindowRule = {
  id: string;
  priorityLevels: string[];
  actionCategories: string[];
  operationalStatuses: string[];
  timeWindow: RadarTimeWindow;
  priority: number;
};

export type OverallRiskLevelRule = {
  id: string;
  maxSeverity: RadarSeverity;
  maxProbability: RadarProbability;
  situationTypes: string[];
  riskLevel: RadarRiskLevel;
  priority: number;
};

export type OwnerRule = {
  id: string;
  disciplines: string[];
  matchKeywords: string[];
  owner: string;
};

export type EmergingScoreWeights = {
  severity: number;
  probability: number;
  confidence: number;
  timelineTrend: number;
  forecast: number;
};
