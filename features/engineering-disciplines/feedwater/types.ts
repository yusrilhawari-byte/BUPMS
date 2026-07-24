/**
 * Feedwater Intelligence discipline types.
 * Production-ready contracts for reporting, AI, historian, and digital twin consumption.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";
import type { EngineeringContext } from "@/shared/plant-model";
import type { EngineeringSignal } from "@/shared/signals";

export type FeedwaterDisciplineStatus =
  | "excellent"
  | "healthy"
  | "attention"
  | "warning"
  | "critical";

export type FeedwaterGrade = "A+" | "A" | "B" | "C" | "D" | "Critical";

export type RecommendationPriority =
  | "immediate"
  | "next-shift"
  | "next-maintenance"
  | "observation"
  | "future-improvement";

export type FeedwaterConfidenceLevel =
  | "very-high"
  | "high"
  | "medium"
  | "low"
  | "unknown";

export type FeedwaterCapabilityStatus =
  | "excellent"
  | "healthy"
  | "attention"
  | "warning"
  | "critical";

export type FeedwaterRootCauseChain = {
  capabilityId: string;
  observation: string;
  engineeringMeaning: string;
  possibleRootCause: string;
  operationalImpact: string;
  businessImpact: string;
  recommendation: string;
};

export type NormalizedFeedwaterCapability = {
  capabilityId: string;
  title: string;
  metricValue: number;
  metricUnit: string;
  performanceScore: number;
  status: FeedwaterCapabilityStatus;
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

export type FeedwaterCorrelationTag = {
  id: string;
  label: string;
  capabilities: string[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

export type FeedwaterEngineeringSummary = {
  overallFeedwaterCondition: string;
  mostProbableEngineeringIssue: string;
  highestOperationalRisk: string;
  immediateRecommendedAction: string;
  preventiveRecommendation: string;
  businessImpact: string;
  engineeringInterpretation: string;
  maintenancePriority: string;
  inspectionPriority: string;
  priorityLevel: RecommendationPriority;
  topFindings: string[];
  /** @deprecated Use overallFeedwaterCondition */
  overallCondition: string;
  /** @deprecated Use mostProbableEngineeringIssue */
  mostProbableIssue: string;
  mostAffectedCapability: string;
};

export type FeedwaterConfidenceBreakdown = {
  inputCompleteness: number;
  validationSuccess: number;
  ruleConsistency: number;
  capabilityAvailability: number;
  engineeringContextAvailability: number;
  historicalAvailability: number;
  overallScore: number;
  level: FeedwaterConfidenceLevel;
};

export type FeedwaterBusinessImpactDetail = {
  estimate: BusinessImpactEstimate;
  fuelIncrease: number;
  steamLoss: number;
  waterConsumptionIncrease: number;
  condensateRecoveryLoss: number;
  chemicalConsumptionIncrease: number;
  operatingCostIncrease: number | null;
  dailyCostProjection: number | null;
  monthlyCostProjection: number | null;
  annualCostProjection: number | null;
  potentialSavingOpportunity: string | null;
};

export type FeedwaterEvidenceSummary = {
  engineeringOverview: string;
  capabilitySummary: string;
  engineeringFindings: string[];
  engineeringCorrelation: string[];
  engineeringInterpretation: string;
  rootCauseChain: FeedwaterRootCauseChain[];
  businessImpact: string;
  recommendations: string[];
  confidence: number;
  confidenceLevel: FeedwaterConfidenceLevel;
  engineeringReferences: string[];
  relatedAssets: string[];
  relatedSignals: string[];
  engineeringContext: EngineeringContext | null;
  historicalTrend?: string;
  /** Legacy aliases */
  overview: string;
  findings: string[];
  interpretation: string;
  references: string[];
};

export type FeedwaterRecommendationSummary = {
  priority: RecommendationPriority;
  primaryAction: string;
  secondaryActions: string[];
  futureImprovement: string | null;
  inspectionPriority: string;
  maintenancePriority: string;
  estimatedTime: string;
};

export type FeedwaterAiReadyMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  engineeringReference: string[];
  calculationTrace: string[];
  ruleTrace: string[];
  confidenceBreakdown: FeedwaterConfidenceBreakdown;
  relatedCapabilities: string[];
  relatedSignals: string[];
  relatedAssets: string[];
};

export type FeedwaterHistorianMetadata = {
  snapshotId?: string;
  timestamp: string;
  plantId: string;
  boilerId: string;
  equipmentId: string;
  runtimeHours?: number;
  shift?: string;
  operator?: string;
};

export type FeedwaterDigitalTwinMetadata = {
  assetContext: string | null;
  operatingMode: string | null;
  upstreamAssets: string[];
  downstreamAssets: string[];
  topologyPath: string[];
};

export type FeedwaterIntelligenceResult = {
  disciplineId: "feedwater";
  plantId: string;
  areaId: string;
  boilerId: string;
  equipmentId: string;
  timestamp: string;
  overallScore: number;
  overallGrade: FeedwaterGrade;
  overallStatus: FeedwaterDisciplineStatus;
  capabilityResults: NormalizedFeedwaterCapability[];
  engineeringSignals: EngineeringSignal[];
  engineeringSummary: FeedwaterEngineeringSummary;
  evidenceSummary: FeedwaterEvidenceSummary;
  recommendationSummary: FeedwaterRecommendationSummary;
  businessImpactSummary: BusinessImpactEstimate;
  businessImpactDetail: FeedwaterBusinessImpactDetail;
  confidence: number;
  confidenceLevel: FeedwaterConfidenceLevel;
  confidenceBreakdown: FeedwaterConfidenceBreakdown;
  engineeringContext: EngineeringContext | null;
  relatedAssets: string[];
  relatedSignals: string[];
  correlationTags: FeedwaterCorrelationTag[];
  aiMetadata: FeedwaterAiReadyMetadata;
  historianMetadata: FeedwaterHistorianMetadata;
  digitalTwinMetadata: FeedwaterDigitalTwinMetadata;
};

export type FeedwaterIntelligenceInput = {
  plantId?: string;
  areaId?: string;
  boilerId?: string;
  equipmentId?: string;
  timestamp?: string;
  includeEngineeringContext?: boolean;
  externalSpecificGasHigh?: boolean;
  externalStackLossHigh?: boolean;
  historicalAvailable?: boolean;
  snapshotId?: string;
  runtimeHours?: number;
  shift?: string;
  operator?: string;
};
