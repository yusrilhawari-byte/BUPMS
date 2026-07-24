/**
 * Root Cause Reasoning Engine — core type contracts.
 * Deterministic WHY reasoning — no formula recalculation.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { CombustionIntelligenceResult } from "@/features/engineering-disciplines/combustion";
import type { FeedwaterIntelligenceResult } from "@/features/engineering-disciplines/feedwater";
import type { SteamIntelligenceResult } from "@/features/engineering-disciplines/steam";
import type { WaterTreatmentIntelligenceResult } from "@/features/engineering-disciplines/water-treatment";
import type { BoilerHealthTimelineResult } from "@/features/engineering-health/history/types";
export type ReasoningDisciplineId =
  | "combustion"
  | "feedwater"
  | "steam"
  | "water-treatment";

export type ReasoningConfidenceLevel =
  | "very-high"
  | "high"
  | "medium"
  | "low"
  | "unknown";

export type ReasoningProblemType =
  | "fuel"
  | "efficiency"
  | "water-chemistry"
  | "steam"
  | "oxygen"
  | "chemical"
  | "condensate"
  | "heat-transfer";

export type VerificationPriority = "immediate" | "high" | "medium" | "low";

/** Registry reasoning chain definition. */
export type RootCauseReasoningRule = {
  id: string;
  title: string;
  description: string;
  problemType: ReasoningProblemType;
  possibleCauses: string[];
  requiredEvidence: string[];
  supportingDisciplines: ReasoningDisciplineId[];
  relatedCapabilities: string[];
  relatedSignals: string[];
  relatedKpis: string[];
  activationFunction: string;
  verificationTemplate: string;
  recommendationGroup: string;
  businessImpactCategory: string;
};

export type NormalizedFinding = {
  id: string;
  source: "discipline" | "correlation" | "signal";
  disciplineId?: ReasoningDisciplineId;
  title: string;
  description: string;
  capabilityId?: string;
  signalCode?: string;
  correlationRuleId?: string;
  severity: "low" | "medium" | "high" | "critical";
};

export type NormalizedReasoningContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  findings: NormalizedFinding[];
  signalCodes: string[];
  degradedCapabilities: Array<{
    capabilityId: string;
    disciplineId: ReasoningDisciplineId;
    title: string;
    observation: string;
    recommendation: string;
    signal: string;
  }>;
  healthyCapabilities: string[];
  correlationFindings: CrossDisciplineCorrelationResult["findings"];
  correlationRootCauses: string[];
  disciplineScores: Record<ReasoningDisciplineId, number>;
  disciplineConfidences: Record<ReasoningDisciplineId, number>;
  aggregatedBusinessImpact: BusinessImpactEstimate;
  historicalTrend?: string;
  forecastDirection?: string;
};

export type EvidenceAttachment = {
  type:
    | "kpi"
    | "capability"
    | "signal"
    | "correlation"
    | "discipline"
    | "trend"
    | "forecast"
    | "interpretation";
  id: string;
  label: string;
  value: string;
  supports: boolean;
};

export type RootCauseHypothesis = {
  id: string;
  ruleId: string;
  problemTitle: string;
  causeLabel: string;
  confidence: number;
  confidenceLevel: ReasoningConfidenceLevel;
  supportingEvidence: EvidenceAttachment[];
  contradictingEvidence: EvidenceAttachment[];
  reasoning: string;
  rank: number;
};

export type VerificationStep = {
  id: string;
  inspectionPoint: string;
  measurementRequired: string;
  instrumentRequired: string;
  acceptanceCriteria: string;
  engineeringNotes: string;
  estimatedDuration: string;
  priority: VerificationPriority;
  safetyNotes: string;
};

export type ReasoningChainResult = {
  ruleId: string;
  observedProblem: string;
  possibleCauses: string[];
  supportingEvidence: EvidenceAttachment[];
  contradictingEvidence: EvidenceAttachment[];
  hypotheses: RootCauseHypothesis[];
  mostProbableCause: string;
  confidence: number;
  confidenceLevel: ReasoningConfidenceLevel;
  verificationSteps: VerificationStep[];
  engineeringRecommendation: string;
  expectedBusinessBenefit: string;
  businessImpact: BusinessImpactEstimate;
  relatedKpis: string[];
  relatedCapabilities: string[];
  relatedDisciplines: ReasoningDisciplineId[];
  reasoningTrace: string[];
};

export type ReasoningConfidenceBreakdown = {
  evidenceCompleteness: number;
  ruleConsistency: number;
  historicalConsistency: number;
  crossDisciplineAgreement: number;
  signalAgreement: number;
  dataCompleteness: number;
  forecastConsistency: number;
  overallScore: number;
  level: ReasoningConfidenceLevel;
};

export type ReasoningAiMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  ruleTrace: string[];
  reasoningTrace: string[];
  hypothesisTrace: string[];
  verificationTrace: string[];
  confidenceBreakdown: ReasoningConfidenceBreakdown;
};

export type ReasoningHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  activeProblemCount: number;
  topHypothesisId: string | null;
};

export type ReasoningDigitalTwinMetadata = {
  assetContext: string | null;
  correlatedCapabilities: string[];
  topologyDisciplines: string[];
};

export type ReasoningPlannerMetadata = {
  plannerReady: boolean;
  workOrderCandidates: string[];
  estimatedTotalDuration: string;
  maintenanceWindow: string | null;
};

export type RootCauseReasoningResult = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  context: NormalizedReasoningContext;
  reasoningChains: ReasoningChainResult[];
  overallRootCause: string;
  alternativeCauses: string[];
  supportingEvidence: EvidenceAttachment[];
  contradictingEvidence: EvidenceAttachment[];
  verificationPlan: VerificationStep[];
  recommendedActions: EngineeringRecommendation[];
  businessImpact: BusinessImpactEstimate;
  confidence: number;
  confidenceLevel: ReasoningConfidenceLevel;
  confidenceBreakdown: ReasoningConfidenceBreakdown;
  engineeringNotes: string[];
  relatedKpis: string[];
  relatedCapabilities: string[];
  relatedDisciplines: ReasoningDisciplineId[];
  reasoningTrace: string[];
  aiMetadata: ReasoningAiMetadata;
  historianMetadata: ReasoningHistorianMetadata;
  digitalTwinMetadata: ReasoningDigitalTwinMetadata;
  plannerMetadata: ReasoningPlannerMetadata;
};

export type RootCauseReasoningInput = {
  equipmentId?: string;
  boilerName?: string;
  timestamp?: string;
  combustion: CombustionIntelligenceResult;
  feedwater: FeedwaterIntelligenceResult;
  steam: SteamIntelligenceResult;
  waterTreatment: WaterTreatmentIntelligenceResult;
  crossDisciplineCorrelation: CrossDisciplineCorrelationResult;
  timeline?: BoilerHealthTimelineResult;
  plantId?: string;
  snapshotId?: string;
  historicalConsistency?: number;
};
