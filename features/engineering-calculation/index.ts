// Types
export type {
  CalculationStatus,
  CalculationRating,
  EngineeringReference,
  CalculationResult,
  InterpretationOutput,
  FormulaCategory,
  FormulaModule,
  RegisteredFormula,
} from "@/features/engineering-calculation/types";

// Constants
export {
  BOILER_EFFICIENCY_THRESHOLDS,
  EXCESS_AIR_THRESHOLDS,
  COMBUSTION_EFFICIENCY_THRESHOLDS,
  BOILER_LOAD_THRESHOLDS,
  BLOWDOWN_THRESHOLDS,
  COC_THRESHOLDS,
  STACK_LOSS_THRESHOLDS,
  ENPI_THRESHOLDS,
  LATENT_HEAT_VAPORIZATION,
  DEFAULT_FUEL_CALORIFIC_VALUE,
  REFERENCE_LABELS,
} from "@/features/engineering-calculation/constants";

// Shared helpers
export {
  createValidator,
  validatePositiveFields,
  validateRequiredNumbers,
  validateNonZeroDenominator,
  mergeValidationResults,
  roundTo,
  roundToSignificant,
  clamp,
  evaluateHigherIsBetter,
  evaluateLowerIsBetter,
  evaluateInRange,
  statusToRating,
  buildInterpretation,
  createFormulaExecutor,
  kgPerHourToTonPerHour,
  tonPerHourToKgPerHour,
  kJToMJ,
  mjToGJ,
  percentToFraction,
  fractionToPercent,
} from "@/features/engineering-calculation/shared";

// Registry
export {
  FormulaRegistry,
  formulaRegistry,
} from "@/features/engineering-calculation/registry/formula-registry";

// Services
export {
  CalculationService,
  calculationService,
  executeCalculation,
} from "@/features/engineering-calculation/services/calculation.service";

export {
  InterpretationEngine,
  interpretationEngine,
} from "@/features/engineering-calculation/services/interpretation-engine.service";

// Boiler formulas
export {
  calculateBoilerEfficiency,
  calculateSteamGeneration,
  calculateSteamFuelRatio,
  calculateEquivalentEvaporation,
  calculateBoilerLoadPercentage,
  boilerEfficiencyFormula,
  steamGenerationFormula,
  steamFuelRatioFormula,
  equivalentEvaporationFormula,
  boilerLoadPercentageFormula,
} from "@/features/engineering-calculation/boiler";

export type {
  BoilerEfficiencyInput,
  SteamGenerationInput,
  SteamFuelRatioInput,
  EquivalentEvaporationInput,
  BoilerLoadPercentageInput,
} from "@/features/engineering-calculation/boiler";

// Combustion formulas
export {
  calculateExcessAir,
  calculateCombustionEfficiency,
  calculateAirFuelRatio,
  excessAirFormula,
  combustionEfficiencyFormula,
  airFuelRatioFormula,
} from "@/features/engineering-calculation/combustion";

export type {
  ExcessAirInput,
  CombustionEfficiencyInput,
  AirFuelRatioInput,
} from "@/features/engineering-calculation/combustion";

// Heat transfer formulas
export {
  calculateStackLoss,
  calculateBlowdownLoss,
  calculateRadiationLoss,
  calculateTotalHeatLoss,
  stackLossFormula,
  blowdownLossFormula,
  radiationLossFormula,
  totalHeatLossFormula,
} from "@/features/engineering-calculation/heat-transfer";

export type {
  StackLossInput,
  BlowdownLossInput,
  RadiationLossInput,
  TotalHeatLossInput,
} from "@/features/engineering-calculation/heat-transfer";

// Water formulas
export {
  calculateBlowdownPercentage,
  calculateCyclesOfConcentration,
  blowdownPercentageFormula,
  cyclesOfConcentrationFormula,
} from "@/features/engineering-calculation/water";

export type {
  BlowdownPercentageInput,
  CyclesOfConcentrationInput,
} from "@/features/engineering-calculation/water";

// Energy formulas
export {
  calculateFuelConsumption,
  calculateSteamCost,
  calculateFuelCost,
  calculateDailyEnergyKpi,
  calculateEnPI,
  fuelConsumptionFormula,
  steamCostFormula,
  fuelCostFormula,
  dailyEnergyKpiFormula,
  enpiFormula,
} from "@/features/engineering-calculation/energy";

export type {
  FuelConsumptionInput,
  SteamCostInput,
  FuelCostInput,
  DailyEnergyKpiInput,
  EnPIInput,
} from "@/features/engineering-calculation/energy";

// Utility formulas
export {
  calculateAverage,
  calculateMovingAverage,
  calculateRollingAverage,
  calculateDelta,
  calculatePercentage,
  calculateTrend,
  averageFormula,
  movingAverageFormula,
  rollingAverageFormula,
  deltaFormula,
  percentageFormula,
  trendFormula,
} from "@/features/engineering-calculation/utilities";

export type {
  AverageInput,
  MovingAverageInput,
  RollingAverageInput,
  DeltaInput,
  PercentageInput,
  TrendInput,
} from "@/features/engineering-calculation/utilities";
