import type {
  RuleCategory,
  RulePriority,
  RuleSeverity,
} from "@/features/engineering-rule/types/rule.types";

/** Severity to numeric impact mapping. */
export const SEVERITY_IMPACT_MAP: Record<RuleSeverity, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
};

/** Health score urgency boundaries. */
export const HEALTH_URGENCY_BOUNDARIES = {
  critical: 40,
  high: 60,
  medium: 75,
} as const;

/** Confidence bonuses by severity. */
export const SEVERITY_CONFIDENCE_BONUS: Record<RuleSeverity, number> = {
  low: 5,
  medium: 10,
  high: 15,
  critical: 20,
};

/** Priority matrix: Impact × Urgency → Priority. */
export const PRIORITY_MATRIX: Record<string, RulePriority> = {
  "4-4": "CRITICAL",
  "4-3": "CRITICAL",
  "4-2": "HIGH",
  "4-1": "HIGH",
  "3-4": "CRITICAL",
  "3-3": "HIGH",
  "3-2": "HIGH",
  "3-1": "MEDIUM",
  "2-4": "HIGH",
  "2-3": "MEDIUM",
  "2-2": "MEDIUM",
  "2-1": "LOW",
  "1-4": "MEDIUM",
  "1-3": "LOW",
  "1-2": "LOW",
  "1-1": "LOW",
};

/** Default rule version. */
export const DEFAULT_RULE_VERSION = "1.0.0";

/** KPI formula name constants for rule conditions. */
export const KPI_FIELDS = {
  boilerEfficiency: "kpi.Boiler Efficiency",
  steamGeneration: "kpi.Steam Generation",
  steamFuelRatio: "kpi.Steam Fuel Ratio",
  boilerLoad: "kpi.Boiler Load Percentage",
  excessAir: "kpi.Excess Air",
  combustionEfficiency: "kpi.Combustion Efficiency",
  airFuelRatio: "kpi.Air Fuel Ratio",
  stackLoss: "kpi.Stack Loss",
  blowdownLoss: "kpi.Blowdown Loss",
  radiationLoss: "kpi.Radiation Loss",
  totalHeatLoss: "kpi.Total Heat Loss",
  blowdownPercentage: "kpi.Blowdown Percentage",
  cyclesOfConcentration: "kpi.Cycles Of Concentration",
  fuelConsumption: "kpi.Fuel Consumption",
  steamCost: "kpi.Steam Cost",
  dailyEnergyKpi: "kpi.Daily Energy KPI",
  enpi: "kpi.EnPI",
} as const;

/** Snapshot-level field paths. */
export const SNAPSHOT_FIELDS = {
  healthScore: "healthScore",
  healthCategory: "healthCategory",
  overallStatus: "overallStatus",
  overallRating: "overallRating",
  warningCount: "warnings.count",
  diagnosisCount: "diagnosis.count",
  opportunityCount: "opportunities.count",
} as const;

/** Rule categories list. */
export const RULE_CATEGORIES: RuleCategory[] = [
  "combustion",
  "heat-transfer",
  "water",
  "energy",
  "safety",
  "steam",
  "utilities",
  "boiler",
];
