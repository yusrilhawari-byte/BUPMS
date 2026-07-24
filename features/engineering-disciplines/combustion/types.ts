/**
 * Combustion Intelligence discipline types.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";
import type { EngineeringContext } from "@/shared/plant-model";
import type { EngineeringSignal } from "@/shared/signals";

export type DisciplineHealthCategory =
  | "excellent"
  | "good"
  | "warning"
  | "critical";

export type RecommendationPriority =
  | "immediate"
  | "next-shift"
  | "next-maintenance"
  | "observation";

export type CombustionCapabilityStatus =
  | "excellent"
  | "normal"
  | "warning"
  | "critical"
  | "healthy";

export type NormalizedCombustionCapability = {
  capabilityId: string;
  title: string;
  metricValue: number;
  metricUnit: string;
  performanceScore: number;
  status: CombustionCapabilityStatus;
  statusLabel: string;
  direction: "higher-is-better" | "lower-is-better";
  deviation: number;
  signal: "degraded" | "improved" | "stable" | "unknown";
  observation: string;
  engineeringInterpretation: string;
  recommendation: string;
  engineeringReference: string;
  confidence: number;
};

export type CombustionCorrelationTag = {
  id: string;
  label: string;
  capabilities: string[];
  reason: string;
  strength: "strong" | "medium" | "weak";
};

export type CombustionEngineeringSummary = {
  overallCondition: string;
  mostProbableIssue: string;
  mostAffectedCapability: string;
  engineeringInterpretation: string;
  priorityLevel: RecommendationPriority;
  topFindings: string[];
};

export type CombustionEvidenceSummary = {
  overview: string;
  capabilitySummary: string;
  findings: string[];
  interpretation: string;
  references: string[];
  businessImpact: string;
  recommendations: string[];
  confidence: number;
  relatedAssets: string[];
};

export type CombustionRecommendationSummary = {
  priority: RecommendationPriority;
  primaryAction: string;
  secondaryActions: string[];
  inspectionPriority: string;
  estimatedTime: string;
};

export type CombustionIntelligenceResult = {
  disciplineId: "combustion";
  equipmentId: string;
  timestamp: string;
  overallScore: number;
  overallStatus: DisciplineHealthCategory;
  capabilityResults: NormalizedCombustionCapability[];
  signals: EngineeringSignal[];
  correlationTags: CombustionCorrelationTag[];
  evidenceSummary: CombustionEvidenceSummary;
  recommendationSummary: CombustionRecommendationSummary;
  businessImpactSummary: BusinessImpactEstimate;
  confidence: number;
  engineeringContext: EngineeringContext | null;
  engineeringSummary: CombustionEngineeringSummary;
};

export type CombustionIntelligenceInput = {
  equipmentId?: string;
  timestamp?: string;
  includeEngineeringContext?: boolean;
};
