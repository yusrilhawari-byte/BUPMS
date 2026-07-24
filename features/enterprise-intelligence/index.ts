// Types
export type {
  EnterpriseTemplateCategory,
  ExecutiveKPIType,
  StrategicInsightType,
  EnterpriseRiskCategory,
  EnterpriseOpportunityType,
  InvestmentPriorityType,
  RecommendationHorizon,
  EnterpriseTemplate,
  EnterpriseState,
  ExecutiveKPI,
  StrategicInsight,
  EnterpriseRisk,
  EnterpriseOpportunity,
  InvestmentPriority,
  ExecutiveRecommendation,
  BusinessImpact,
  EnterpriseIntelligenceSnapshot,
  EnterpriseIntelligenceReport,
} from "@/features/enterprise-intelligence/types";

// Constants
export {
  MAX_ENTERPRISE_SUMMARY_LINES,
  ENTERPRISE_READINESS_THRESHOLDS,
  EXECUTIVE_KPI_TARGETS,
  EXECUTIVE_KPI_TYPES,
  INVESTMENT_PRIORITY_WEIGHTS,
  BUSINESS_IMPACT_FACTORS,
  ENTERPRISE_HEALTH_WEIGHTS,
  ENTERPRISE_RISK_THRESHOLDS,
} from "@/features/enterprise-intelligence/constants";

// Shared
export {
  validateFleetIntelligenceReportInput,
  clamp,
  roundTo,
  fleetAverage,
  getBenchmarkAverage,
  valueToTrend,
  valueToStatus,
  scoreToSeverity,
  createValidator,
  type ValidationResult,
} from "@/features/enterprise-intelligence/shared";

// Aggregation
export {
  aggregateEnterprise,
  enterpriseAggregator,
} from "@/features/enterprise-intelligence/aggregation/enterprise-aggregator.engine";

// Executive KPI
export {
  generateExecutiveKPIs,
  executiveKpiEngine,
} from "@/features/enterprise-intelligence/executive-kpi/executive-kpi.engine";

// Strategic Insight
export {
  generateStrategicInsights,
  strategicInsightEngine,
} from "@/features/enterprise-intelligence/strategy/strategic-insight.engine";

// Enterprise Risk
export {
  generateEnterpriseRisks,
  enterpriseRiskEngine,
} from "@/features/enterprise-intelligence/risk/enterprise-risk.engine";

// Enterprise Opportunity
export {
  generateEnterpriseOpportunities,
  enterpriseOpportunityEngine,
} from "@/features/enterprise-intelligence/opportunity/enterprise-opportunity.engine";

// Investment Prioritization
export {
  prioritizeInvestments,
  investmentPrioritizationEngine,
} from "@/features/enterprise-intelligence/investment/investment-prioritization.engine";

// Executive Recommendation
export {
  generateExecutiveRecommendations,
  executiveRecommendationEngine,
} from "@/features/enterprise-intelligence/recommendation/executive-recommendation.engine";

// Business Impact
export {
  estimateBusinessImpact,
  businessImpactEngine,
} from "@/features/enterprise-intelligence/business-impact/business-impact.engine";

// Builders
export {
  buildEnterpriseSnapshot,
  enterpriseBuilder,
} from "@/features/enterprise-intelligence/builders/enterprise.builder";

export {
  buildEnterpriseReport,
  enterpriseReportBuilder,
} from "@/features/enterprise-intelligence/builders/enterprise-report.builder";

// Registry
export {
  EnterpriseRegistry,
  enterpriseRegistry,
} from "@/features/enterprise-intelligence/registry/enterprise-registry";

export { SEED_ENTERPRISE_TEMPLATES } from "@/features/enterprise-intelligence/registry/seed-enterprise";

// Services
export {
  EnterpriseIntelligenceService,
  enterpriseIntelligenceService,
  buildEnterpriseReportFromFleet,
} from "@/features/enterprise-intelligence/services/enterprise-intelligence.service";
