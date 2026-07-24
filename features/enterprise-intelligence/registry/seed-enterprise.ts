import type { EnterpriseTemplate } from "@/features/enterprise-intelligence/types/enterprise.types";

/** Helper to create enterprise template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: EnterpriseTemplate["category"],
  subType: string,
  weight: number = 1.0
): EnterpriseTemplate {
  return {
    id,
    code,
    title,
    description: `Enterprise template for ${title.toLowerCase()}.`,
    category,
    subType,
    weight,
    tags: [category.toLowerCase(), subType.toLowerCase()],
  };
}

/** 60 seed enterprise templates. */
export const SEED_ENTERPRISE_TEMPLATES: EnterpriseTemplate[] = [
  // KPI (10)
  createTemplate("ent-kp01", "ENT-KPI-001", "Energy Cost KPI", "KPI", "ENERGY_COST", 1.4),
  createTemplate("ent-kp02", "ENT-KPI-002", "Fuel Consumption KPI", "KPI", "FUEL_CONSUMPTION", 1.3),
  createTemplate("ent-kp03", "ENT-KPI-003", "Steam Production KPI", "KPI", "STEAM_PRODUCTION", 1.2),
  createTemplate("ent-kp04", "ENT-KPI-004", "Reliability KPI", "KPI", "RELIABILITY", 1.4),
  createTemplate("ent-kp05", "ENT-KPI-005", "Availability KPI", "KPI", "AVAILABILITY", 1.3),
  createTemplate("ent-kp06", "ENT-KPI-006", "Safety KPI", "KPI", "SAFETY", 1.5),
  createTemplate("ent-kp07", "ENT-KPI-007", "Maintenance Cost KPI", "KPI", "MAINTENANCE_COST", 1.2),
  createTemplate("ent-kp08", "ENT-KPI-008", "Optimization Index KPI", "KPI", "OPTIMIZATION_INDEX", 1.3),
  createTemplate("ent-kp09", "ENT-KPI-009", "Fleet Health KPI", "KPI", "FLEET_HEALTH", 1.4),
  createTemplate("ent-kp10", "ENT-KPI-010", "Fleet Confidence KPI", "KPI", "FLEET_CONFIDENCE", 1.1),

  // STRATEGY (8)
  createTemplate("ent-st01", "ENT-STRATEGY-001", "Top Performing Plant Insight", "STRATEGY", "TOP_PERFORMER", 1.3),
  createTemplate("ent-st02", "ENT-STRATEGY-002", "Lowest Performing Plant Insight", "STRATEGY", "LOWEST_PERFORMER", 1.3),
  createTemplate("ent-st03", "ENT-STRATEGY-003", "Fastest Improvement Insight", "STRATEGY", "FASTEST_IMPROVEMENT", 1.2),
  createTemplate("ent-st04", "ENT-STRATEGY-004", "Highest Risk Area Insight", "STRATEGY", "HIGHEST_RISK", 1.5),
  createTemplate("ent-st05", "ENT-STRATEGY-005", "Fleet Trend Insight", "STRATEGY", "FLEET_TREND", 1.1),
  createTemplate("ent-st06", "ENT-STRATEGY-006", "Optimization Leader Insight", "STRATEGY", "OPTIMIZATION_LEADER", 1.2),
  createTemplate("ent-st07", "ENT-STRATEGY-007", "Safety Leadership Insight", "STRATEGY", "TOP_PERFORMER", 1.4),
  createTemplate("ent-st08", "ENT-STRATEGY-008", "Reliability Leadership Insight", "STRATEGY", "TOP_PERFORMER", 1.2),

  // RISK (10)
  createTemplate("ent-rk01", "ENT-RISK-001", "Fuel Supply Risk", "RISK", "FUEL_SUPPLY", 1.5),
  createTemplate("ent-rk02", "ENT-RISK-002", "Utility Availability Risk", "RISK", "UTILITY_AVAILABILITY", 1.3),
  createTemplate("ent-rk03", "ENT-RISK-003", "Maintenance Capacity Risk", "RISK", "MAINTENANCE_CAPACITY", 1.4),
  createTemplate("ent-rk04", "ENT-RISK-004", "Regulatory Compliance Risk", "RISK", "REGULATORY_COMPLIANCE", 1.5),
  createTemplate("ent-rk05", "ENT-RISK-005", "Operational Continuity Risk", "RISK", "OPERATIONAL_CONTINUITY", 1.4),
  createTemplate("ent-rk06", "ENT-RISK-006", "Fleet Degradation Risk", "RISK", "OPERATIONAL_CONTINUITY", 1.3),
  createTemplate("ent-rk07", "ENT-RISK-007", "Safety Compliance Risk", "RISK", "REGULATORY_COMPLIANCE", 1.5),
  createTemplate("ent-rk08", "ENT-RISK-008", "Equipment Failure Risk", "RISK", "MAINTENANCE_CAPACITY", 1.3),
  createTemplate("ent-rk09", "ENT-RISK-009", "Energy Cost Risk", "RISK", "FUEL_SUPPLY", 1.2),
  createTemplate("ent-rk10", "ENT-RISK-010", "Production Disruption Risk", "RISK", "OPERATIONAL_CONTINUITY", 1.4),

  // OPPORTUNITY (10)
  createTemplate("ent-op01", "ENT-OPP-001", "Fuel Saving Opportunity", "OPPORTUNITY", "FUEL_SAVING", 1.3),
  createTemplate("ent-op02", "ENT-OPP-002", "Heat Recovery Opportunity", "OPPORTUNITY", "HEAT_RECOVERY", 1.2),
  createTemplate("ent-op03", "ENT-OPP-003", "Water Saving Opportunity", "OPPORTUNITY", "WATER_SAVING", 1.1),
  createTemplate("ent-op04", "ENT-OPP-004", "Maintenance Optimization Opportunity", "OPPORTUNITY", "MAINTENANCE_OPTIMIZATION", 1.3),
  createTemplate("ent-op05", "ENT-OPP-005", "Production Optimization Opportunity", "OPPORTUNITY", "PRODUCTION_OPTIMIZATION", 1.4),
  createTemplate("ent-op06", "ENT-OPP-006", "Reliability Improvement Opportunity", "OPPORTUNITY", "PRODUCTION_OPTIMIZATION", 1.2),
  createTemplate("ent-op07", "ENT-OPP-007", "Safety Enhancement Opportunity", "OPPORTUNITY", "MAINTENANCE_OPTIMIZATION", 1.3),
  createTemplate("ent-op08", "ENT-OPP-008", "Steam Efficiency Opportunity", "OPPORTUNITY", "HEAT_RECOVERY", 1.2),
  createTemplate("ent-op09", "ENT-OPP-009", "Cross-Plant Best Practice Opportunity", "OPPORTUNITY", "PRODUCTION_OPTIMIZATION", 1.2),
  createTemplate("ent-op10", "ENT-OPP-010", "Optimization Scaling Opportunity", "OPPORTUNITY", "FUEL_SAVING", 1.3),

  // INVESTMENT (8)
  createTemplate("ent-in01", "ENT-INVEST-001", "Boiler Upgrade CAPEX", "INVESTMENT", "CAPEX", 1.4),
  createTemplate("ent-in02", "ENT-INVEST-002", "Economizer Installation CAPEX", "INVESTMENT", "CAPEX", 1.3),
  createTemplate("ent-in03", "ENT-INVEST-003", "Safety System CAPEX", "INVESTMENT", "CAPEX", 1.5),
  createTemplate("ent-in04", "ENT-INVEST-004", "Predictive Maintenance OPEX", "INVESTMENT", "OPEX", 1.2),
  createTemplate("ent-in05", "ENT-INVEST-005", "Water Treatment OPEX", "INVESTMENT", "OPEX", 1.1),
  createTemplate("ent-in06", "ENT-INVEST-006", "Combustion Optimization OPEX", "INVESTMENT", "OPEX", 1.3),
  createTemplate("ent-in07", "ENT-INVEST-007", "Fleet Digital Twin CAPEX", "INVESTMENT", "CAPEX", 1.2),
  createTemplate("ent-in08", "ENT-INVEST-008", "Reliability Program OPEX", "INVESTMENT", "OPEX", 1.3),

  // EXECUTIVE (8)
  createTemplate("ent-ex01", "ENT-EXEC-001", "Immediate Action Recommendation", "EXECUTIVE", "IMMEDIATE", 1.5),
  createTemplate("ent-ex02", "ENT-EXEC-002", "Quarterly Review Recommendation", "EXECUTIVE", "QUARTERLY", 1.2),
  createTemplate("ent-ex03", "ENT-EXEC-003", "Annual Strategy Recommendation", "EXECUTIVE", "ANNUAL", 1.3),
  createTemplate("ent-ex04", "ENT-EXEC-004", "Strategic Transformation Recommendation", "EXECUTIVE", "STRATEGIC", 1.4),
  createTemplate("ent-ex05", "ENT-EXEC-005", "Safety Executive Action", "EXECUTIVE", "IMMEDIATE", 1.5),
  createTemplate("ent-ex06", "ENT-EXEC-006", "Investment Approval Recommendation", "EXECUTIVE", "QUARTERLY", 1.3),
  createTemplate("ent-ex07", "ENT-EXEC-007", "Fleet Optimization Recommendation", "EXECUTIVE", "ANNUAL", 1.2),
  createTemplate("ent-ex08", "ENT-EXEC-008", "Risk Mitigation Recommendation", "EXECUTIVE", "IMMEDIATE", 1.4),

  // BUSINESS_IMPACT (6)
  createTemplate("ent-bi01", "ENT-IMPACT-001", "Annual Cost Saving Impact", "BUSINESS_IMPACT", "COST_SAVING", 1.4),
  createTemplate("ent-bi02", "ENT-IMPACT-002", "CO2 Reduction Impact", "BUSINESS_IMPACT", "CO2_REDUCTION", 1.3),
  createTemplate("ent-bi03", "ENT-IMPACT-003", "Reliability Gain Impact", "BUSINESS_IMPACT", "RELIABILITY_GAIN", 1.2),
  createTemplate("ent-bi04", "ENT-IMPACT-004", "Availability Gain Impact", "BUSINESS_IMPACT", "AVAILABILITY_GAIN", 1.2),
  createTemplate("ent-bi05", "ENT-IMPACT-005", "Risk Reduction Impact", "BUSINESS_IMPACT", "RISK_REDUCTION", 1.3),
  createTemplate("ent-bi06", "ENT-IMPACT-006", "Combined Business Impact", "BUSINESS_IMPACT", "COMBINED", 1.5),
];
