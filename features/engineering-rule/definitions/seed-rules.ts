import type { EngineeringRule } from "@/features/engineering-rule/types/rule.types";
import { DEFAULT_RULE_VERSION, KPI_FIELDS, SNAPSHOT_FIELDS } from "@/features/engineering-rule/constants/rule-config";

/** Creates a rule definition helper. */
function rule(
  partial: Omit<EngineeringRule, "version"> & { version?: string }
): EngineeringRule {
  return { version: DEFAULT_RULE_VERSION, ...partial };
}

/** Default seed rules — 22 reusable engineering rules. */
export const SEED_RULES: EngineeringRule[] = [
  rule({
    id: "rule-001",
    code: "BLR-EFF-LOW",
    name: "Low Boiler Efficiency",
    category: "boiler",
    severity: "high",
    priority: "HIGH",
    confidenceWeight: 70,
    enabled: true,
    description: "Boiler efficiency is below acceptable operating threshold.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.boilerEfficiency}.status`, operator: "EQUAL", value: "WARNING" },
        { field: `${KPI_FIELDS.boilerEfficiency}.status`, operator: "EQUAL", value: "CRITICAL" },
      ],
    },
    actions: ["Review combustion tuning", "Inspect heat transfer surfaces for fouling"],
    references: ["ASME PTC 4", "Company Standard BLR-001"],
  }),

  rule({
    id: "rule-002",
    code: "HT-STACK-HIGH",
    name: "High Stack Loss",
    category: "heat-transfer",
    severity: "high",
    priority: "HIGH",
    confidenceWeight: 75,
    enabled: true,
    description: "Stack heat loss exceeds acceptable limit.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.stackLoss}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.stackLoss}.value`, operator: "GREATER_THAN", value: 12 },
      ],
    },
    actions: ["Evaluate economizer performance", "Check flue gas temperature"],
    references: ["ASME PTC 4-4"],
  }),

  rule({
    id: "rule-003",
    code: "WTR-BD-HIGH",
    name: "High Blowdown Rate",
    category: "water",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 65,
    enabled: true,
    description: "Blowdown percentage is above target.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.blowdownPercentage}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.blowdownPercentage}.value`, operator: "GREATER_THAN", value: 5 },
      ],
    },
    actions: ["Review water treatment program", "Increase cycles of concentration"],
    references: ["Company Standard WTR-002"],
  }),

  rule({
    id: "rule-004",
    code: "COMB-XS-AIR",
    name: "High Excess Air",
    category: "combustion",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 70,
    enabled: true,
    description: "Excess air is above optimal combustion range.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.excessAir}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.excessAir}.value`, operator: "GREATER_THAN", value: 15 },
      ],
    },
    actions: ["Perform burner tuning", "Optimize O₂ trim controller"],
    references: ["ASME PTC 4-3"],
  }),

  rule({
    id: "rule-005",
    code: "STM-SFR-LOW",
    name: "Low Steam Fuel Ratio",
    category: "steam",
    severity: "high",
    priority: "HIGH",
    confidenceWeight: 68,
    enabled: true,
    description: "Steam-to-fuel ratio is below target productivity.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.steamFuelRatio}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.steamFuelRatio}.value`, operator: "LESS_THAN", value: 4 },
      ],
    },
    actions: ["Review fuel consumption vs steam output", "Check boiler load"],
    references: ["Company Standard STM-001"],
  }),

  rule({
    id: "rule-006",
    code: "ENG-ENPI-POOR",
    name: "Poor EnPI Performance",
    category: "energy",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 60,
    enabled: true,
    description: "Energy Performance Indicator shows degradation vs baseline.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.enpi}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.enpi}.value`, operator: "GREATER_THAN", value: 5 },
      ],
    },
    actions: ["Review energy conservation measures", "Compare against baseline period"],
    references: ["ISO 50001"],
  }),

  rule({
    id: "rule-007",
    code: "WTR-COC-LOW",
    name: "Water Cycle Low",
    category: "water",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 65,
    enabled: true,
    description: "Cycles of concentration below target — excessive blowdown.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.cyclesOfConcentration}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.cyclesOfConcentration}.value`, operator: "LESS_THAN", value: 4 },
      ],
    },
    actions: ["Improve water treatment", "Reduce blowdown rate"],
    references: ["Company Standard WTR-003"],
  }),

  rule({
    id: "rule-008",
    code: "COMB-EFF-WARN",
    name: "Combustion Warning",
    category: "combustion",
    severity: "high",
    priority: "HIGH",
    confidenceWeight: 72,
    enabled: true,
    description: "Combustion efficiency is degraded.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.combustionEfficiency}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
      ],
    },
    actions: ["Tune burner air/fuel ratio", "Inspect fuel delivery system"],
    references: ["ASME PTC 4-3"],
  }),

  rule({
    id: "rule-009",
    code: "ENG-FUEL-HIGH",
    name: "Fuel Consumption High",
    category: "energy",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 55,
    enabled: true,
    description: "Fuel consumption KPI indicates elevated usage.",
    conditions: {
      logical: "AND",
      conditions: [
        { field: `${KPI_FIELDS.fuelConsumption}.status`, operator: "EXISTS" },
        { field: `${KPI_FIELDS.fuelConsumption}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
      ],
    },
    actions: ["Review load profile", "Investigate efficiency losses"],
    references: ["ISO 50001"],
  }),

  rule({
    id: "rule-010",
    code: "HT-RECOVERY-OPP",
    name: "Heat Recovery Opportunity",
    category: "heat-transfer",
    severity: "low",
    priority: "LOW",
    confidenceWeight: 50,
    enabled: true,
    description: "Heat recovery opportunity identified in performance snapshot.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: "opportunity.has.heat-recovery", operator: "EQUAL", value: true },
        { field: `${KPI_FIELDS.stackLoss}.value`, operator: "GREATER_THAN", value: 10 },
      ],
    },
    actions: ["Evaluate economizer installation", "Assess blowdown heat recovery"],
    references: ["Generic Engineering"],
  }),

  rule({
    id: "rule-011",
    code: "SAF-MARGIN-LOW",
    name: "Safety Margin Low",
    category: "safety",
    severity: "critical",
    priority: "CRITICAL",
    confidenceWeight: 80,
    enabled: true,
    description: "Overall plant health score indicates critical safety margin.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: SNAPSHOT_FIELDS.healthScore, operator: "LESS_THAN", value: 40 },
        { field: SNAPSHOT_FIELDS.overallStatus, operator: "EQUAL", value: "CRITICAL" },
      ],
    },
    actions: ["Immediate supervisory review required", "Consider load reduction"],
    references: ["Company Standard SAF-001"],
  }),

  rule({
    id: "rule-012",
    code: "STM-GEN-LOW",
    name: "Steam Generation Low",
    category: "steam",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 55,
    enabled: true,
    description: "Steam generation rate is below expected output.",
    conditions: {
      logical: "AND",
      conditions: [
        { field: `${KPI_FIELDS.steamGeneration}.status`, operator: "EXISTS" },
        { field: `${KPI_FIELDS.steamGeneration}.value`, operator: "LESS_THAN", value: 20 },
      ],
    },
    actions: ["Review demand/load schedule", "Check boiler availability"],
    references: ["Company Standard STM-002"],
  }),

  rule({
    id: "rule-013",
    code: "BLR-LOAD-HIGH",
    name: "Boiler Overload",
    category: "boiler",
    severity: "critical",
    priority: "CRITICAL",
    confidenceWeight: 78,
    enabled: true,
    description: "Boiler load exceeds rated capacity.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.boilerLoad}.status`, operator: "EQUAL", value: "CRITICAL" },
        { field: `${KPI_FIELDS.boilerLoad}.value`, operator: "GREATER_THAN", value: 100 },
      ],
    },
    actions: ["Reduce boiler load immediately", "Bring additional capacity online"],
    references: ["ASME", "Company Standard SAF-002"],
  }),

  rule({
    id: "rule-014",
    code: "HT-RAD-HIGH",
    name: "Radiation Loss High",
    category: "heat-transfer",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 60,
    enabled: true,
    description: "Surface radiation and convection losses are elevated.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.radiationLoss}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.radiationLoss}.value`, operator: "GREATER_THAN", value: 1.5 },
      ],
    },
    actions: ["Inspect boiler insulation", "Repair damaged refractory"],
    references: ["ASME PTC 4"],
  }),

  rule({
    id: "rule-015",
    code: "HT-TOTAL-HIGH",
    name: "Total Heat Loss High",
    category: "heat-transfer",
    severity: "high",
    priority: "HIGH",
    confidenceWeight: 74,
    enabled: true,
    description: "Combined heat losses exceed acceptable threshold.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.totalHeatLoss}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.totalHeatLoss}.value`, operator: "GREATER_THAN", value: 18 },
      ],
    },
    actions: ["Break down loss components", "Prioritize largest loss source"],
    references: ["ASME PTC 4"],
  }),

  rule({
    id: "rule-016",
    code: "ENG-DAILY-LOW",
    name: "Daily Energy KPI Low",
    category: "energy",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 62,
    enabled: true,
    description: "Daily energy KPI below target efficiency.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.dailyEnergyKpi}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.dailyEnergyKpi}.value`, operator: "LESS_THAN", value: 78 },
      ],
    },
    actions: ["Review daily operating parameters", "Compare shift performance"],
    references: ["ISO 50001"],
  }),

  rule({
    id: "rule-017",
    code: "ENG-STEAM-COST",
    name: "Steam Cost High",
    category: "energy",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 58,
    enabled: true,
    description: "Steam production cost exceeds target.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.steamCost}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.steamCost}.value`, operator: "GREATER_THAN", value: 6 },
      ],
    },
    actions: ["Review fuel pricing and efficiency", "Optimize steam demand"],
    references: ["ISO 50001", "Company Standard ENG-001"],
  }),

  rule({
    id: "rule-018",
    code: "HT-BDLOSS-HIGH",
    name: "Blowdown Loss High",
    category: "heat-transfer",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 63,
    enabled: true,
    description: "Blowdown heat loss exceeds acceptable level.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.blowdownLoss}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
        { field: `${KPI_FIELDS.blowdownLoss}.value`, operator: "GREATER_THAN", value: 3 },
      ],
    },
    actions: ["Install blowdown heat recovery", "Reduce blowdown rate"],
    references: ["ASME PTC 4"],
  }),

  rule({
    id: "rule-019",
    code: "COMB-AFR-OUT",
    name: "Air Fuel Ratio Out of Range",
    category: "combustion",
    severity: "medium",
    priority: "MEDIUM",
    confidenceWeight: 66,
    enabled: true,
    description: "Air-to-fuel ratio is outside optimal combustion range.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: `${KPI_FIELDS.airFuelRatio}.status`, operator: "IN", value: ["WARNING", "CRITICAL"] },
      ],
    },
    actions: ["Adjust burner registers", "Verify fuel and air flow meters"],
    references: ["ASME PTC 4-3"],
  }),

  rule({
    id: "rule-020",
    code: "BLR-LOAD-LOW",
    name: "Boiler Load Low",
    category: "boiler",
    severity: "low",
    priority: "LOW",
    confidenceWeight: 45,
    enabled: true,
    description: "Boiler operating at very low load — efficiency penalty likely.",
    conditions: {
      logical: "AND",
      conditions: [
        { field: `${KPI_FIELDS.boilerLoad}.status`, operator: "EXISTS" },
        { field: `${KPI_FIELDS.boilerLoad}.value`, operator: "LESS_THAN", value: 40 },
      ],
    },
    actions: ["Consider boiler turndown optimization", "Review scheduling"],
    references: ["Company Standard BLR-002"],
  }),

  rule({
    id: "rule-021",
    code: "SAF-HEALTH-CRIT",
    name: "Health Score Critical",
    category: "safety",
    severity: "critical",
    priority: "CRITICAL",
    confidenceWeight: 85,
    enabled: true,
    description: "Plant health score is in critical range.",
    conditions: {
      logical: "OR",
      conditions: [
        { field: SNAPSHOT_FIELDS.healthScore, operator: "LESS_THAN", value: 50 },
        { field: SNAPSHOT_FIELDS.healthCategory, operator: "IN", value: ["Poor", "Critical"] },
      ],
    },
    actions: ["Escalate to plant management", "Conduct comprehensive plant review"],
    references: ["Company Standard SAF-001"],
  }),

  rule({
    id: "rule-022",
    code: "UTIL-WARN-MULTI",
    name: "Multiple Active Warnings",
    category: "utilities",
    severity: "high",
    priority: "HIGH",
    confidenceWeight: 70,
    enabled: true,
    description: "Multiple performance warnings active simultaneously.",
    conditions: {
      logical: "AND",
      conditions: [
        { field: SNAPSHOT_FIELDS.warningCount, operator: "GREATER_EQUAL", value: 3 },
      ],
    },
    actions: ["Review all active warnings", "Prioritize corrective actions"],
    references: ["Generic Engineering"],
  }),
];
