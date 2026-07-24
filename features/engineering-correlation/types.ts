/**
 * Engineering Correlation Engine — shared contracts.
 * Generic types consumed by all engine modules. No capability-specific logic.
 */

export type CapabilitySignal = "degraded" | "improved" | "stable" | "unknown";

export type CapabilityDirection = "higher-is-better" | "lower-is-better";

export type CapabilitySeverity = "low" | "medium" | "high";

export type CapabilityStatus =
  | "healthy"
  | "warning"
  | "critical"
  | "excellent"
  | "normal";

/** Normalized capability output — engine consumes ONLY this shape. */
export type CapabilityResult = {
  capabilityId: string;
  title: string;
  status: CapabilityStatus;
  direction: CapabilityDirection;
  metricValue: number;
  metricUnit: string;
  deviation: number;
  signal: CapabilitySignal;
  severity: CapabilitySeverity;
  observation: string;
  engineeringMeaning: string;
  recommendation: string;
  possibleCauses: string[];
  engineeringReference: string;
};

export type CorrelationType =
  | "positive"
  | "negative"
  | "none"
  | "unknown";

export type CorrelationStrength = "strong" | "medium" | "weak" | "none";

export type Correlation = {
  id: string;
  ruleId: string;
  capabilityA: string;
  capabilityB: string;
  type: CorrelationType;
  strength: CorrelationStrength;
  reason: string;
  supportingCapabilities: string[];
};

export type ConfidenceResult = {
  score: number;
  supportingCapabilityCount: number;
  supportingCorrelationCount: number;
  explanation: string;
};

export type RecommendationPriority = "low" | "medium" | "high" | "critical";

export type PriorityResult = {
  level: RecommendationPriority;
  score: number;
  explanation: string;
  factors: {
    severity: CapabilitySeverity;
    confidence: number;
    businessImpactSeverity: string;
    capabilityCount: number;
  };
};

export type BusinessImpact = {
  dailyCost: number;
  monthlyCost: number;
  annualProjection: number;
  severityLabel: string;
  summary: string;
  additionalGasNm3PerH: number;
  additionalFuelCostPerHour: number;
};

export type EngineeringFinding = {
  id: string;
  title: string;
  description: string;
  relatedCapabilities: string[];
  strength: CorrelationStrength;
};

export type CorrelationSummary = {
  totalCorrelations: number;
  strongCorrelations: number;
  degradedCapabilities: number;
  mostProbableCause: string;
  summary: string;
};

export type EngineeringRecommendation = {
  recommendation: string;
  inspectionOrder: string[];
  expectedBenefit: string;
  estimatedSaving: string;
  priority: RecommendationPriority;
};

export type CorrelationEvidence = {
  observation: string;
  capabilityFindings: string;
  correlationAnalysis: string;
  engineeringMeaning: string;
  businessImpact: string;
  recommendation: string;
  confidence: number;
  engineeringReferences: string;
  mostProbableCause: string;
};

/** AI-ready unified output object. */
export type EngineeringCorrelationResult = {
  capabilities: CapabilityResult[];
  correlations: Correlation[];
  confidence: ConfidenceResult;
  priority: PriorityResult;
  businessImpact: BusinessImpact;
  recommendation: EngineeringRecommendation;
  evidence: CorrelationEvidence;
  findings: EngineeringFinding[];
  correlationSummary: CorrelationSummary;
};

export type ImpactResourceInput = {
  gasNm3PerH?: number;
  steamTonPerH?: number;
  waterM3PerH?: number;
  chemicalCostPerHour?: number;
  electricityKwhPerH?: number;
  gasPricePerNm3?: number;
  operatingHoursPerDay?: number;
};
