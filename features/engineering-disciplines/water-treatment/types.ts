/**
 * Water Treatment Intelligence discipline types.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";
import type { EngineeringContext } from "@/shared/plant-model";
import type { EngineeringSignal } from "@/shared/signals";

export type WaterTreatmentDisciplineStatus =
  | "excellent"
  | "healthy"
  | "attention"
  | "warning"
  | "critical";

export type WaterTreatmentGrade = "A+" | "A" | "B" | "C" | "D" | "Critical";

export type RecommendationPriority =
  | "immediate"
  | "next-shift"
  | "next-maintenance"
  | "observation"
  | "future-improvement";

export type WaterTreatmentConfidenceLevel =
  | "very-high"
  | "high"
  | "medium"
  | "low"
  | "unknown";

export type WaterTreatmentCapabilityStatus =
  | "excellent"
  | "healthy"
  | "attention"
  | "warning"
  | "critical";

export type WaterTreatmentRootCauseChain = {
  capabilityId: string;
  observation: string;
  engineeringMeaning: string;
  possibleRootCause: string;
  operationalImpact: string;
  businessImpact: string;
  recommendation: string;
};

export type NormalizedWaterTreatmentCapability = {
  capabilityId: string;
  title: string;
  metricValue: number;
  metricUnit: string;
  performanceScore: number;
  status: WaterTreatmentCapabilityStatus;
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

export type WaterTreatmentCorrelationTag = {
  id: string;
  label: string;
  capabilities: string[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

export type WaterTreatmentEngineeringSummary = {
  overallWaterTreatmentCondition: string;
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
  inspectionPriority: string;
  maintenancePriority: string;
};

export type WaterTreatmentConfidenceBreakdown = {
  inputCompleteness: number;
  validationQuality: number;
  ruleConsistency: number;
  capabilityAvailability: number;
  engineeringContextAvailability: number;
  historicalAvailability: number;
  overallScore: number;
  level: WaterTreatmentConfidenceLevel;
};

export type WaterTreatmentBusinessImpactDetail = {
  estimate: BusinessImpactEstimate;
  fuelIncrease: number;
  steamLoss: number;
  chemicalCost: number;
  waterCost: number;
  resinCost: number;
  maintenanceCost: number;
  tubeFailureRisk: string | null;
  scaleCleaningCost: number;
  corrosionCost: number;
  shutdownRisk: string | null;
  operatingCostIncrease: number | null;
  dailyCostProjection: number | null;
  monthlyCostProjection: number | null;
  annualCostProjection: number | null;
  potentialSaving: string | null;
};

export type WaterTreatmentEvidenceSummary = {
  engineeringOverview: string;
  capabilitySummary: string;
  engineeringFindings: string[];
  engineeringCorrelation: string[];
  engineeringInterpretation: string;
  rootCauseChain: WaterTreatmentRootCauseChain[];
  businessImpact: string;
  recommendations: string[];
  confidence: number;
  confidenceLevel: WaterTreatmentConfidenceLevel;
  engineeringReferences: string[];
  relatedAssets: string[];
  relatedSignals: string[];
  relatedKpis: string[];
  engineeringContext: EngineeringContext | null;
  historicalTrend?: string;
};

export type WaterTreatmentRecommendationSummary = {
  priority: RecommendationPriority;
  primaryAction: string;
  secondaryActions: string[];
  futureImprovement: string | null;
  inspectionPriority: string;
  maintenancePriority: string;
  estimatedTime: string;
};

export type WaterTreatmentAiReadyMetadata = {
  assumptions: string[];
  formulaTrace: string[];
  engineeringReference: string[];
  calculationTrace: string[];
  ruleTrace: string[];
  assumptionTrace: string[];
  confidenceBreakdown: WaterTreatmentConfidenceBreakdown;
  relatedCapabilities: string[];
  relatedSignals: string[];
  relatedAssets: string[];
};

export type WaterTreatmentHistorianMetadata = {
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

export type WaterTreatmentDigitalTwinMetadata = {
  assetContext: string | null;
  operatingMode: string | null;
  upstreamAssets: string[];
  downstreamAssets: string[];
  topologyPath: string[];
};

export type WaterTreatmentIntelligenceResult = {
  disciplineId: "water-treatment";
  plantId: string;
  areaId: string;
  boilerId: string;
  equipmentId: string;
  timestamp: string;
  overallScore: number;
  overallGrade: WaterTreatmentGrade;
  overallStatus: WaterTreatmentDisciplineStatus;
  capabilityResults: NormalizedWaterTreatmentCapability[];
  engineeringSignals: EngineeringSignal[];
  engineeringSummary: WaterTreatmentEngineeringSummary;
  evidenceSummary: WaterTreatmentEvidenceSummary;
  recommendationSummary: WaterTreatmentRecommendationSummary;
  businessImpactSummary: BusinessImpactEstimate;
  businessImpactDetail: WaterTreatmentBusinessImpactDetail;
  confidence: number;
  confidenceLevel: WaterTreatmentConfidenceLevel;
  confidenceBreakdown: WaterTreatmentConfidenceBreakdown;
  engineeringContext: EngineeringContext | null;
  relatedAssets: string[];
  relatedSignals: string[];
  correlationTags: WaterTreatmentCorrelationTag[];
  aiMetadata: WaterTreatmentAiReadyMetadata;
  historianMetadata: WaterTreatmentHistorianMetadata;
  digitalTwinMetadata: WaterTreatmentDigitalTwinMetadata;
};

export type WaterTreatmentIntelligenceInput = {
  plantId?: string;
  areaId?: string;
  boilerId?: string;
  equipmentId?: string;
  timestamp?: string;
  includeEngineeringContext?: boolean;
  externalFeedwaterHealthy?: boolean;
  externalCondensateReturnLow?: boolean;
  externalMakeupHigh?: boolean;
  historicalAvailable?: boolean;
  snapshotId?: string;
  runtimeHours?: number;
  shift?: string;
  operator?: string;
};
