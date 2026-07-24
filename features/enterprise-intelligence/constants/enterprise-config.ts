import type { ExecutiveKPIType } from "@/features/enterprise-intelligence/types/enterprise.types";

/** Maximum summary lines. */
export const MAX_ENTERPRISE_SUMMARY_LINES = 10;

/** Enterprise readiness thresholds. */
export const ENTERPRISE_READINESS_THRESHOLDS = {
  ready: 80,
  partial: 55,
} as const;

/** Executive KPI targets. */
export const EXECUTIVE_KPI_TARGETS: Record<ExecutiveKPIType, number> = {
  ENERGY_COST: 85,
  FUEL_CONSUMPTION: 80,
  STEAM_PRODUCTION: 82,
  RELIABILITY: 88,
  AVAILABILITY: 90,
  SAFETY: 92,
  MAINTENANCE_COST: 78,
  OPTIMIZATION_INDEX: 75,
};

/** Executive KPI types in processing order. */
export const EXECUTIVE_KPI_TYPES: ExecutiveKPIType[] = [
  "ENERGY_COST",
  "FUEL_CONSUMPTION",
  "STEAM_PRODUCTION",
  "RELIABILITY",
  "AVAILABILITY",
  "SAFETY",
  "MAINTENANCE_COST",
  "OPTIMIZATION_INDEX",
];

/** Investment priority weights. */
export const INVESTMENT_PRIORITY_WEIGHTS = {
  roi: 0.25,
  payback: 0.2,
  riskReduction: 0.2,
  businessValue: 0.2,
  engineeringValue: 0.15,
} as const;

/** Business impact estimation factors. */
export const BUSINESS_IMPACT_FACTORS = {
  costSavingPerHealthPoint: 5000,
  co2PerFuelPoint: 12,
  reliabilityGainPerPoint: 0.5,
  availabilityGainPerPoint: 0.4,
  riskReductionPerRisk: 3,
} as const;

/** Enterprise health weights. */
export const ENTERPRISE_HEALTH_WEIGHTS = {
  fleetHealth: 0.35,
  fleetOptimization: 0.25,
  safety: 0.2,
  reliability: 0.2,
} as const;

/** Risk severity thresholds. */
export const ENTERPRISE_RISK_THRESHOLDS = {
  critical: 80,
  high: 60,
  medium: 40,
} as const;
