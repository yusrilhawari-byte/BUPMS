/** Formula name constants — mirrors Engineering Calculation Engine registry. */
export const FORMULA_NAMES = {
  boilerEfficiency: "Boiler Efficiency",
  steamGeneration: "Steam Generation",
  steamFuelRatio: "Steam Fuel Ratio",
  equivalentEvaporation: "Equivalent Evaporation",
  boilerLoadPercentage: "Boiler Load Percentage",
  excessAir: "Excess Air",
  combustionEfficiency: "Combustion Efficiency",
  airFuelRatio: "Air Fuel Ratio",
  stackLoss: "Stack Loss",
  blowdownLoss: "Blowdown Loss",
  radiationLoss: "Radiation Loss",
  totalHeatLoss: "Total Heat Loss",
  blowdownPercentage: "Blowdown Percentage",
  cyclesOfConcentration: "Cycles Of Concentration",
  fuelConsumption: "Fuel Consumption",
  steamCost: "Steam Cost",
  fuelCost: "Fuel Cost",
  dailyEnergyKpi: "Daily Energy KPI",
  enpi: "EnPI",
} as const;

/** KPI targets aligned with Calculation Engine thresholds. */
export const KPI_TARGETS = {
  [FORMULA_NAMES.boilerEfficiency]: 85,
  [FORMULA_NAMES.steamGeneration]: 40,
  [FORMULA_NAMES.steamFuelRatio]: 6,
  [FORMULA_NAMES.equivalentEvaporation]: 40,
  [FORMULA_NAMES.boilerLoadPercentage]: 80,
  [FORMULA_NAMES.excessAir]: 15,
  [FORMULA_NAMES.combustionEfficiency]: 88,
  [FORMULA_NAMES.airFuelRatio]: 18,
  [FORMULA_NAMES.stackLoss]: 12,
  [FORMULA_NAMES.blowdownLoss]: 2,
  [FORMULA_NAMES.radiationLoss]: 1,
  [FORMULA_NAMES.totalHeatLoss]: 15,
  [FORMULA_NAMES.blowdownPercentage]: 5,
  [FORMULA_NAMES.cyclesOfConcentration]: 7,
  [FORMULA_NAMES.fuelConsumption]: 0,
  [FORMULA_NAMES.steamCost]: 5,
  [FORMULA_NAMES.fuelCost]: 0,
  [FORMULA_NAMES.dailyEnergyKpi]: 85,
  [FORMULA_NAMES.enpi]: 0,
} as const;

/** Status-to-score mapping for health calculation. */
export const STATUS_SCORE_MAP = {
  EXCELLENT: 100,
  GOOD: 80,
  WARNING: 55,
  CRITICAL: 25,
  UNKNOWN: 50,
} as const;

/** Health category boundaries. */
export const HEALTH_CATEGORY_BOUNDARIES = {
  excellent: 90,
  good: 75,
  fair: 60,
  poor: 40,
} as const;

/** Trend slope thresholds for direction classification. */
export const TREND_SLOPE_THRESHOLD = 0.05;

/** Default rolling/moving window for trend analysis. */
export const DEFAULT_TREND_WINDOW = 3;
