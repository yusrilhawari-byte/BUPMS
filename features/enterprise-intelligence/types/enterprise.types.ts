import type { Timestamp } from "@/lib/core/types/common";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";

/** Enterprise template category. */
export type EnterpriseTemplateCategory =
  | "KPI"
  | "STRATEGY"
  | "RISK"
  | "OPPORTUNITY"
  | "INVESTMENT"
  | "EXECUTIVE"
  | "BUSINESS_IMPACT"
  | "AGGREGATION";

/** Executive KPI type. */
export type ExecutiveKPIType =
  | "ENERGY_COST"
  | "FUEL_CONSUMPTION"
  | "STEAM_PRODUCTION"
  | "RELIABILITY"
  | "AVAILABILITY"
  | "SAFETY"
  | "MAINTENANCE_COST"
  | "OPTIMIZATION_INDEX";

/** Strategic insight type. */
export type StrategicInsightType =
  | "TOP_PERFORMER"
  | "LOWEST_PERFORMER"
  | "FASTEST_IMPROVEMENT"
  | "HIGHEST_RISK"
  | "FLEET_TREND"
  | "OPTIMIZATION_LEADER";

/** Enterprise risk category. */
export type EnterpriseRiskCategory =
  | "FUEL_SUPPLY"
  | "UTILITY_AVAILABILITY"
  | "MAINTENANCE_CAPACITY"
  | "REGULATORY_COMPLIANCE"
  | "OPERATIONAL_CONTINUITY";

/** Enterprise opportunity type. */
export type EnterpriseOpportunityType =
  | "FUEL_SAVING"
  | "HEAT_RECOVERY"
  | "WATER_SAVING"
  | "MAINTENANCE_OPTIMIZATION"
  | "PRODUCTION_OPTIMIZATION";

/** Investment priority type. */
export type InvestmentPriorityType = "CAPEX" | "OPEX";

/** Executive recommendation horizon. */
export type RecommendationHorizon = "IMMEDIATE" | "QUARTERLY" | "ANNUAL" | "STRATEGIC";

/** Enterprise template in registry. */
export type EnterpriseTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: EnterpriseTemplateCategory;
  subType: string;
  weight: number;
  tags: string[];
};

/** Enterprise aggregate state. */
export type EnterpriseState = {
  plantCount: number;
  totalEquipment: number;
  fleetHealth: number;
  fleetOptimization: number;
  fleetConfidence: number;
  averageSafety: number;
  averageReliability: number;
  averageAvailability: number;
  benchmarkCount: number;
  riskCount: number;
  opportunityCount: number;
  bestPracticeCount: number;
  sourceTimestamp: Timestamp;
};

/** Executive KPI for enterprise reporting. */
export type ExecutiveKPI = {
  id: string;
  code: string;
  name: string;
  kpiType: ExecutiveKPIType;
  value: number;
  unit: string;
  target: number;
  status: "ON_TARGET" | "BELOW_TARGET" | "ABOVE_TARGET";
  trend: "IMPROVING" | "STABLE" | "DECLINING";
};

/** Strategic engineering insight. */
export type StrategicInsight = {
  id: string;
  insightType: StrategicInsightType;
  title: string;
  description: string;
  affectedPlants: string[];
  confidence: number;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
};

/** Enterprise-level risk. */
export type EnterpriseRisk = {
  id: string;
  code: string;
  category: EnterpriseRiskCategory;
  title: string;
  description: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  affectedPlants: string[];
  riskScore: number;
  mitigationStrategy: string;
};

/** Enterprise-wide opportunity. */
export type EnterpriseOpportunity = {
  id: string;
  code: string;
  opportunityType: EnterpriseOpportunityType;
  title: string;
  description: string;
  targetPlants: string[];
  estimatedValue: number;
  confidence: number;
  priority: "LOW" | "MEDIUM" | "HIGH";
};

/** Investment priority for CAPEX/OPEX. */
export type InvestmentPriority = {
  id: string;
  code: string;
  title: string;
  investmentType: InvestmentPriorityType;
  roi: number;
  paybackMonths: number;
  riskReduction: number;
  businessValue: number;
  engineeringValue: number;
  priorityScore: number;
  rationale: string;
};

/** Executive management recommendation. */
export type ExecutiveRecommendation = {
  id: string;
  code: string;
  title: string;
  description: string;
  horizon: RecommendationHorizon;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  affectedAreas: string[];
  expectedOutcome: string;
};

/** Business impact estimation. */
export type BusinessImpact = {
  annualCostSaving: number;
  co2ReductionTons: number;
  reliabilityGainPercent: number;
  availabilityGainPercent: number;
  riskReductionPercent: number;
  currency: string;
  confidence: number;
};

/** Enterprise intelligence snapshot. */
export type EnterpriseIntelligenceSnapshot = {
  enterprise: EnterpriseState;
  executiveKPIs: ExecutiveKPI[];
  strategicInsights: StrategicInsight[];
  enterpriseRisks: EnterpriseRisk[];
  enterpriseOpportunities: EnterpriseOpportunity[];
  investmentPriorities: InvestmentPriority[];
  executiveRecommendations: ExecutiveRecommendation[];
  businessImpact: BusinessImpact;
  enterpriseHealth: number;
  enterpriseConfidence: number;
  enterpriseReadiness: number;
};

/** Enterprise intelligence report output. */
export type EnterpriseIntelligenceReport = {
  enterprise: EnterpriseState;
  executiveKPIs: ExecutiveKPI[];
  strategicInsights: StrategicInsight[];
  enterpriseRisks: EnterpriseRisk[];
  enterpriseOpportunities: EnterpriseOpportunity[];
  investmentPriorities: InvestmentPriority[];
  executiveRecommendations: ExecutiveRecommendation[];
  businessImpact: BusinessImpact;
  enterpriseHealth: number;
  enterpriseConfidence: number;
  enterpriseReadiness: number;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};
