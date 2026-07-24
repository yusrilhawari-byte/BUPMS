/**
 * Cross Discipline Correlation Engine — core type contracts.
 * Reasoning across discipline outputs only — no formula recalculation.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { CombustionIntelligenceResult } from "@/features/engineering-disciplines/combustion";
import type { FeedwaterIntelligenceResult } from "@/features/engineering-disciplines/feedwater";
import type { SteamIntelligenceResult } from "@/features/engineering-disciplines/steam";
import type { WaterTreatmentIntelligenceResult } from "@/features/engineering-disciplines/water-treatment";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type { EngineeringSignal } from "@/shared/signals";

export type CrossDisciplineId =
  | "combustion"
  | "feedwater"
  | "steam"
  | "water-treatment"
  | "health-index";

export type CrossDisciplineConfidenceLevel =
  | "very-high"
  | "high"
  | "medium"
  | "low"
  | "unknown";

export type CrossDisciplinePriority =
  | "immediate"
  | "high"
  | "medium"
  | "low"
  | "observation";

export type CapabilitySignalState = "degraded" | "improved" | "stable" | "unknown";

export type NormalizedCapabilitySnapshot = {
  capabilityId: string;
  title: string;
  disciplineId: CrossDisciplineId;
  signal: CapabilitySignalState;
  status: string;
  performanceScore: number;
  observation: string;
  recommendation: string;
  engineeringInterpretation: string;
};

export type NormalizedDisciplineSnapshot = {
  disciplineId: CrossDisciplineId;
  title: string;
  overallScore: number;
  overallStatus: string;
  confidence: number;
  isHealthy: boolean;
  isDegraded: boolean;
  capabilities: NormalizedCapabilitySnapshot[];
  signalCodes: string[];
  evidenceOverview: string;
  topFindings: string[];
  correlationTagIds: string[];
  businessImpactSummary: string;
};

export type NormalizedCrossDisciplineContext = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  disciplines: NormalizedDisciplineSnapshot[];
  allCapabilities: NormalizedCapabilitySnapshot[];
  allSignalCodes: string[];
  boilerHealthScore: number;
  boilerHealthStatus: string;
  boilerHealthConfidence: number;
  executiveFindings: string[];
  aggregatedBusinessImpact: BusinessImpactEstimate;
};

/** Registry rule definition — evaluation delegated to rule-runner by function key. */
export type CrossDisciplineCorrelationRule = {
  id: string;
  title: string;
  description: string;
  priority: number;
  requiredDisciplines: CrossDisciplineId[];
  requiredCapabilities: string[];
  requiredSignals: string[];
  requiredKPIs: string[];
  evaluationFunction: string;
  businessImpactType: string;
  recommendationGroup: string;
  publishedSignalCode: string;
  rootCauseLabel: string;
  strength: "strong" | "medium" | "weak";
};

export type RuleEvaluationResult = {
  ruleId: string;
  matched: boolean;
  matchReason: string;
  supportingDisciplines: CrossDisciplineId[];
  supportingCapabilities: string[];
  supportingSignals: string[];
  supportingKpis: string[];
};

export type CrossDisciplineCorrelationFinding = {
  id: string;
  ruleId: string;
  title: string;
  problem: string;
  finding: string;
  rootCauseLabel: string;
  supportingDisciplines: CrossDisciplineId[];
  supportingCapabilities: string[];
  supportingKpis: string[];
  supportingSignals: string[];
  evidenceList: string[];
  reasoning: string;
  engineeringInterpretation: string;
  recommendedVerification: string;
  recommendedAction: string;
  businessImpact: BusinessImpactEstimate;
  confidence: number;
  confidenceLevel: CrossDisciplineConfidenceLevel;
  priority: CrossDisciplinePriority;
  strength: "strong" | "medium" | "weak";
  publishedSignalCode: string;
  recommendationGroup: string;
};

export type CrossDisciplineConfidenceBreakdown = {
  evidenceCompleteness: number;
  disciplineConfidence: number;
  historicalConsistency: number;
  signalConsistency: number;
  ruleConsistency: number;
  supportingDisciplines: number;
  overallScore: number;
  level: CrossDisciplineConfidenceLevel;
};

export type CrossDisciplineExecutiveRecommendation = {
  priority: CrossDisciplinePriority;
  primaryAction: string;
  secondaryActions: string[];
  rootCauseCandidates: string[];
  verificationSteps: string[];
  businessImpactSummary: string;
};

export type CrossDisciplineAiMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  ruleTrace: string[];
  disciplineTrace: string[];
  relatedRules: string[];
  relatedSignals: string[];
  confidenceBreakdown: CrossDisciplineConfidenceBreakdown;
};

export type CrossDisciplineHistorianMetadata = {
  timestamp: string;
  equipmentId: string;
  boilerName: string;
  plantId?: string;
  snapshotId?: string;
  disciplineCount: number;
  matchedRuleCount: number;
};

export type CrossDisciplineDigitalTwinMetadata = {
  assetContext: string | null;
  topologyDisciplines: string[];
  correlatedCapabilities: string[];
};

export type CrossDisciplineCorrelationResult = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  context: NormalizedCrossDisciplineContext;
  matchedRules: RuleEvaluationResult[];
  findings: CrossDisciplineCorrelationFinding[];
  rootCauseCandidates: CrossDisciplineCorrelationFinding[];
  executiveRecommendation: CrossDisciplineExecutiveRecommendation;
  publishedSignals: EngineeringSignal[];
  overallConfidence: number;
  overallConfidenceLevel: CrossDisciplineConfidenceLevel;
  confidenceBreakdown: CrossDisciplineConfidenceBreakdown;
  aggregatedBusinessImpact: BusinessImpactEstimate;
  aiMetadata: CrossDisciplineAiMetadata;
  historianMetadata: CrossDisciplineHistorianMetadata;
  digitalTwinMetadata: CrossDisciplineDigitalTwinMetadata;
  ruleTrace: string[];
  disciplineTrace: string[];
};

export type CrossDisciplineCorrelationInput = {
  equipmentId?: string;
  boilerName?: string;
  timestamp?: string;
  combustion: CombustionIntelligenceResult;
  feedwater: FeedwaterIntelligenceResult;
  steam: SteamIntelligenceResult;
  waterTreatment: WaterTreatmentIntelligenceResult;
  boilerHealth: BoilerHealthResult;
  historicalConsistency?: number;
  plantId?: string;
  snapshotId?: string;
};
