/**
 * Steam Intelligence discipline types.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";
import type { EngineeringContext } from "@/shared/plant-model";
import type { EngineeringSignal } from "@/shared/signals";

export type SteamDisciplineStatus =
  | "excellent"
  | "healthy"
  | "attention"
  | "warning"
  | "critical";

export type SteamGrade = "A+" | "A" | "B" | "C" | "D" | "Critical";

export type RecommendationPriority =
  | "immediate"
  | "next-shift"
  | "next-maintenance"
  | "observation"
  | "future-improvement";

export type SteamConfidenceLevel =
  | "very-high"
  | "high"
  | "medium"
  | "low"
  | "unknown";

export type SteamCapabilityStatus =
  | "excellent"
  | "healthy"
  | "attention"
  | "warning"
  | "critical";

export type SteamRootCauseChain = {
  capabilityId: string;
  observation: string;
  engineeringMeaning: string;
  possibleRootCause: string;
  operationalImpact: string;
  businessImpact: string;
  recommendation: string;
};

export type NormalizedSteamCapability = {
  capabilityId: string;
  title: string;
  metricValue: number;
  metricUnit: string;
  performanceScore: number;
  status: SteamCapabilityStatus;
  statusLabel: string;
  direction: "higher-is-better" | "lower-is-better";
  deviation: number;
  signal: "degraded" | "improved" | "stable" | "unknown";
  observation: string;
  engineeringInterpretation: string;
  possibleRootCause: string;
  operationalImpact: string;
  recommendation: string;
  engineeringReference: string;
  confidence: number;
};

export type SteamCorrelationTag = {
  id: string;
  label: string;
  capabilities: string[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

export type SteamEngineeringSummary = {
  overallSteamCondition: string;
  mostProbableEngineeringIssue: string;
  highestOperationalRisk: string;
  immediateAction: string;
  preventiveAction: string;
  maintenanceRecommendation: string;
  businessImpact: string;
  engineeringInterpretation: string;
  priorityLevel: RecommendationPriority;
  topFindings: string[];
  mostAffectedCapability: string;
};

export type SteamConfidenceBreakdown = {
  inputCompleteness: number;
  validationQuality: number;
  ruleConsistency: number;
  capabilityAvailability: number;
  engineeringContextAvailability: number;
  historicalAvailability: number;
  overallScore: number;
  level: SteamConfidenceLevel;
};

export type SteamBusinessImpactDetail = {
  estimate: BusinessImpactEstimate;
  fuelIncrease: number;
  steamLoss: number;
  energyLoss: number;
  productionCapacityLoss: number;
  condensateRecoveryLoss: number;
  flashSteamRecoveryLoss: number;
  operatingCostIncrease: number | null;
  dailyCostProjection: number | null;
  monthlyCostProjection: number | null;
  annualCostProjection: number | null;
  potentialSaving: string | null;
};

export type SteamEvidenceSummary = {
  engineeringOverview: string;
  capabilitySummary: string;
  engineeringFindings: string[];
  engineeringCorrelation: string[];
  engineeringInterpretation: string;
  rootCauseChain: SteamRootCauseChain[];
  businessImpact: string;
  recommendations: string[];
  confidence: number;
  confidenceLevel: SteamConfidenceLevel;
  engineeringReferences: string[];
  relatedAssets: string[];
  relatedSignals: string[];
  engineeringContext: EngineeringContext | null;
  historicalTrend?: string;
};

export type SteamRecommendationSummary = {
  priority: RecommendationPriority;
  primaryAction: string;
  secondaryActions: string[];
  futureImprovement: string | null;
  inspectionPriority: string;
  maintenancePriority: string;
  estimatedTime: string;
};

export type SteamAiReadyMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  engineeringReference: string[];
  calculationTrace: string[];
  ruleTrace: string[];
  confidenceBreakdown: SteamConfidenceBreakdown;
  relatedCapabilities: string[];
  relatedSignals: string[];
  relatedAssets: string[];
};

export type SteamHistorianMetadata = {
  snapshotId?: string;
  timestamp: string;
  plantId: string;
  areaId: string;
  boilerId: string;
  equipmentId: string;
  runtimeHours?: number;
  shift?: string;
  operator?: string;
};

export type SteamDigitalTwinMetadata = {
  assetContext: string | null;
  operatingMode: string | null;
  upstreamAssets: string[];
  downstreamAssets: string[];
  topologyPath: string[];
};

export type SteamIntelligenceResult = {
  disciplineId: "steam";
  plantId: string;
  areaId: string;
  boilerId: string;
  equipmentId: string;
  timestamp: string;
  overallScore: number;
  overallGrade: SteamGrade;
  overallStatus: SteamDisciplineStatus;
  capabilityResults: NormalizedSteamCapability[];
  engineeringSignals: EngineeringSignal[];
  engineeringSummary: SteamEngineeringSummary;
  evidenceSummary: SteamEvidenceSummary;
  recommendationSummary: SteamRecommendationSummary;
  businessImpactSummary: BusinessImpactEstimate;
  businessImpactDetail: SteamBusinessImpactDetail;
  confidence: number;
  confidenceLevel: SteamConfidenceLevel;
  confidenceBreakdown: SteamConfidenceBreakdown;
  engineeringContext: EngineeringContext | null;
  relatedAssets: string[];
  relatedSignals: string[];
  correlationTags: SteamCorrelationTag[];
  aiMetadata: SteamAiReadyMetadata;
  historianMetadata: SteamHistorianMetadata;
  digitalTwinMetadata: SteamDigitalTwinMetadata;
};

export type SteamIntelligenceInput = {
  plantId?: string;
  areaId?: string;
  boilerId?: string;
  equipmentId?: string;
  timestamp?: string;
  includeEngineeringContext?: boolean;
  externalCombustionHealthy?: boolean;
  externalFeedwaterHealthy?: boolean;
  externalSpecificGasHigh?: boolean;
  historicalAvailable?: boolean;
  snapshotId?: string;
  runtimeHours?: number;
  shift?: string;
  operator?: string;
};
