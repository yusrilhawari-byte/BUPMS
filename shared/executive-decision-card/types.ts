/**
 * Executive Decision Card — core type contracts.
 * Single executive view per boiler — no engineering calculations.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type {
  BoilerHealthTimelineResult,
  HealthForecast,
} from "@/features/engineering-health/history/types";
import type { EngineeringSignal } from "@/shared/signals";

export type ExecutiveStatus =
  | "NORMAL"
  | "GOOD"
  | "ATTENTION"
  | "WARNING"
  | "HIGH RISK"
  | "CRITICAL";

export type ExecutiveHighlight = {
  topPriority: string | null;
  topOpportunity: string | null;
  topRisk: string | null;
  topRootCause: string | null;
  topBusinessImpact: string | null;
  topAction: string | null;
  topOwner: string | null;
  confidence: number;
};

export type ExecutiveBusinessImpact = {
  summary: string;
  primaryCategory: string | null;
  annualProjection: number | null;
  monthlyProjection: number | null;
  currency: string;
};

export type OperationalReadiness = {
  status: ExecutiveStatus;
  operationalStatus: string;
  opportunityStatus: string;
  healthScore: number;
  healthStatus: string;
  readyForOperation: boolean;
  requiresAttention: boolean;
  requiresImmediateAction: boolean;
};

export type ExecutiveAiMetadata = {
  assumptions: string[];
  aggregationTrace: string[];
  statusTrace: string[];
  headlineTemplateId: string | null;
  sourceModules: string[];
};

export type ExecutiveHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  executiveStatus: ExecutiveStatus;
  healthScore: number;
  operationalStatus: string;
};

export type ExecutiveDigitalTwinMetadata = {
  assetContext: string | null;
  affectedDisciplines: string[];
  signalCount: number;
  optimizationDisciplines: string[];
};

export type ExecutivePlannerMetadata = {
  plannerReady: boolean;
  todayActionCount: number;
  immediateActionRequired: boolean;
  recommendedWindow: string;
  shutdownCandidates: number;
};

export type NormalizedExecutiveContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  healthScore: number;
  healthStatus: string;
  healthGrade: string;
  healthConfidence: number;
  operationalStatus: string;
  opportunityStatus: string;
  trendDirection: string;
  trendLabel: string;
  forecastStatus: string;
  forecastInterpretation: string;
  rootCause: string;
  highestRiskCategory: string;
  highestRiskLevel: string;
  businessImpactSummary: string;
  signalCount: number;
};

export type ExecutiveDecisionCard = {
  equipmentId: string;
  boilerName: string;
  overallStatus: ExecutiveStatus;
  headline: string;
  executiveSummary: string;
  topPriority: string | null;
  topOpportunity: string | null;
  topRisk: string | null;
  topRootCause: string | null;
  topBusinessImpact: string | null;
  recommendedTodayAction: string | null;
  recommendedOwner: string | null;
  actionWindow: string | null;
  overallConfidence: number;
  overallHealth: number;
  overallTrend: string;
  overallForecast: string;
  businessImpact: ExecutiveBusinessImpact;
  operationalReadiness: OperationalReadiness;
  keySignals: string[];
  topRecommendations: string[];
  topOpportunities: string[];
  topEvidence: string[];
  highlights: ExecutiveHighlight;
  generatedAt: string;
  historianMetadata: ExecutiveHistorianMetadata;
  digitalTwinMetadata: ExecutiveDigitalTwinMetadata;
  plannerMetadata: ExecutivePlannerMetadata;
  aiMetadata: ExecutiveAiMetadata;
};

export type TimelineResult = BoilerHealthTimelineResult;
export type ForecastResult = HealthForecast;

export type ExecutiveDecisionCardInput = {
  boilerHealth: BoilerHealthResult;
  operationalPriority: OperationalPriorityResult;
  engineeringOpportunity: EngineeringOpportunityResult;
  rootCauseReasoning?: RootCauseReasoningResult;
  crossDisciplineCorrelation?: CrossDisciplineCorrelationResult;
  timeline?: TimelineResult;
  forecast?: ForecastResult;
  businessImpacts?: BusinessImpactEstimate[];
  recommendations?: EngineeringRecommendation[];
  signals?: EngineeringSignal[];
  plantId?: string;
  snapshotId?: string;
};

export type ExecutiveStatusRule = {
  id: string;
  operationalStatuses: string[];
  healthStatuses: string[];
  trendDirections: string[];
  forecastStatuses: string[];
  executiveStatus: ExecutiveStatus;
  priority: number;
};

export type HeadlineTemplate = {
  id: string;
  executiveStatuses: ExecutiveStatus[];
  dominantFactor: "priority" | "opportunity" | "trend" | "risk" | "stable";
  template: string;
  priority: number;
};

export type SummarySectionTemplate = {
  id: string;
  section: "health" | "priority" | "opportunity" | "trend" | "forecast" | "business" | "action";
  template: string;
  includeWhen: ExecutiveStatus[];
};
