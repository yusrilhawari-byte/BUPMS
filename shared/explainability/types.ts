/**
 * Explainability Engine — core type contracts.
 * Deterministic engineering explanations — no calculations.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { VerificationStep } from "../root-cause-reasoning/types";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type { EngineeringSignal } from "@/shared/signals";

export type ExplainabilityConfidenceLevel =
  | "very-high"
  | "high"
  | "medium"
  | "low"
  | "unknown";

export type ExplanationSourceType =
  | "reasoning"
  | "correlation"
  | "discipline"
  | "health"
  | "signal"
  | "recommendation";

/** Registry entry for explanation narrative templates. */
export type ExplanationRegistryEntry = {
  id: string;
  title: string;
  description: string;
  conclusionType: "root-cause" | "correlation" | "health-degradation" | "recommendation";
  narrativeTemplate: string;
  assumptionKeys: string[];
  requiredEvidenceTypes: string[];
  weightFactors: string[];
};

export type ExplainabilityConfidenceFactor = {
  factor: string;
  weight: number;
  score: number;
  contribution: number;
  label: string;
  description: string;
};

export type ExplainabilityConfidenceBreakdown = {
  evidence: number;
  ruleConsistency: number;
  correlation: number;
  disciplineAgreement: number;
  historicalAvailability: number;
  missingInformation: number;
  overallScore: number;
  level: ExplainabilityConfidenceLevel;
  factors: ExplainabilityConfidenceFactor[];
};

export type MatchedRuleExplanation = {
  ruleId: string;
  registryTitle: string;
  source: "reasoning" | "correlation";
  matchedCondition: string;
  supportingSignals: string[];
  supportingKpis: string[];
  supportingCapabilities: string[];
};

export type EvidenceChainItem = {
  id: string;
  type: string;
  label: string;
  value: string;
  supports: boolean;
  source: ExplanationSourceType;
  chainOrder: number;
};

export type AlternativeCauseExplanation = {
  causeLabel: string;
  probability: number;
  rank: number;
  rejectionReason: string;
  missingEvidence: string[];
  isPrimary: boolean;
};

export type RejectedReason = {
  causeLabel: string;
  reason: string;
  missingEvidence: string[];
};

export type ExplainabilityAiMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  ruleTrace: string[];
  reasoningTrace: string[];
  narrativeTrace: string[];
  confidenceBreakdown: ExplainabilityConfidenceBreakdown;
  sourceModules: string[];
};

export type ExplainabilityHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  selectedRootCause: string;
  matchedRuleCount: number;
  confidenceLevel: ExplainabilityConfidenceLevel;
};

export type ExplainabilityDigitalTwinMetadata = {
  assetContext: string | null;
  correlatedCapabilities: string[];
  topologyDisciplines: string[];
  activeSignalCount: number;
};

export type ExplainabilityPlannerMetadata = {
  plannerReady: boolean;
  verificationStepCount: number;
  recommendedActionCount: number;
};

export type NormalizedExplainabilityContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  selectedRootCause: string;
  primaryProblem: string;
  primaryCause: string;
  healthScore: number;
  healthStatus: string;
  healthNarrative: string;
  correlationRuleCount: number;
  reasoningChainCount: number;
  signalCodes: string[];
  disciplineScores: Array<{
    disciplineId: string;
    score: number;
    status: string;
    confidence: number;
  }>;
  hasHistoricalTrend: boolean;
  hasForecast: boolean;
  businessImpactSummary: string;
};

export type EngineeringExplanation = {
  title: string;
  summary: string;
  selectedRootCause: string;
  confidence: number;
  confidenceLevel: ExplainabilityConfidenceLevel;
  confidenceBreakdown: ExplainabilityConfidenceBreakdown;
  matchedRules: MatchedRuleExplanation[];
  supportingEvidence: EvidenceChainItem[];
  contradictingEvidence: EvidenceChainItem[];
  assumptions: string[];
  alternativeCauses: AlternativeCauseExplanation[];
  rejectedReasons: RejectedReason[];
  ruleTrace: string[];
  disciplineTrace: string[];
  signalTrace: string[];
  businessImpactSummary: string;
  recommendedAction: string;
  verificationPlan: VerificationStep[];
  relatedKPIs: string[];
  relatedCapabilities: string[];
  relatedDisciplines: string[];
  engineeringNarrative: string[];
  historianMetadata: ExplainabilityHistorianMetadata;
  digitalTwinMetadata: ExplainabilityDigitalTwinMetadata;
  plannerMetadata: ExplainabilityPlannerMetadata;
  aiMetadata: ExplainabilityAiMetadata;
};

export type EngineeringExplanationInput = {
  rootCauseReasoning: RootCauseReasoningResult;
  crossDisciplineCorrelation: CrossDisciplineCorrelationResult;
  boilerHealth: BoilerHealthResult;
  recommendations?: EngineeringRecommendation[];
  signals?: EngineeringSignal[];
  plantId?: string;
  snapshotId?: string;
  historicalAvailability?: number;
};
