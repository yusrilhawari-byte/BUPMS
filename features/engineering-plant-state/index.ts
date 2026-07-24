// Types
export type {
  PlantTemplateCategory,
  PlantComponentStatus,
  PlantObjectIntelligence,
  PlantComponentState,
  BoilerState,
  SteamSystemState,
  WaterTreatmentState,
  FuelSystemState,
  AuxiliaryState,
  UtilityState,
  PlantState,
  PlantHealthSummary,
  EngineeringPlantState,
  EngineeringPlantStateReport,
  PlantTemplate,
} from "@/features/engineering-plant-state/types";

// Constants
export {
  HEALTH_STATUS_THRESHOLDS,
  CONFIDENCE_READINESS_THRESHOLDS,
  MAX_PLANT_STATE_SUMMARY_LINES,
  DEFAULT_PLANT_CODE,
  DEFAULT_PLANT_NAME,
  STATUS_PRIORITY,
  CANONICAL_BOILER_COUNT,
} from "@/features/engineering-plant-state/constants";

// Shared
export {
  validateOptimizationReportInput,
  clamp,
  healthToStatus,
  resolveConfidence,
  resolveHealth,
  mapIntelligence,
  emptyIntelligence,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-plant-state/shared";

export { buildComponentState } from "@/features/engineering-plant-state/shared/component-state.helper";

// Boiler
export {
  buildBoilerState,
  buildAllBoilerStates,
  boilerStateBuilder,
} from "@/features/engineering-plant-state/boiler/boiler-state.builder";

// Steam
export {
  buildSteamSystemState,
  steamSystemBuilder,
} from "@/features/engineering-plant-state/steam/steam-system.builder";

// Water
export {
  buildWaterTreatmentState,
  waterTreatmentBuilder,
} from "@/features/engineering-plant-state/water/water-treatment.builder";

// Fuel
export {
  buildFuelSystemState,
  fuelSystemBuilder,
} from "@/features/engineering-plant-state/fuel/fuel-system.builder";

// Auxiliary
export {
  buildAuxiliaryState,
  auxiliaryBuilder,
} from "@/features/engineering-plant-state/auxiliary/auxiliary.builder";

// Utility
export {
  buildUtilityState,
  utilityStateBuilder,
} from "@/features/engineering-plant-state/utility/utility-state.builder";

// Health
export {
  buildPlantHealthSummary,
  plantHealthBuilder,
} from "@/features/engineering-plant-state/health/plant-health.builder";

// Builders
export {
  buildEngineeringPlantState,
  buildPlantRootState,
  plantStateBuilder,
} from "@/features/engineering-plant-state/builders/plant-state.builder";

export {
  buildPlantStateReport,
  plantStateReportBuilder,
} from "@/features/engineering-plant-state/builders/plant-state-report.builder";

// Registry
export {
  PlantRegistry,
  plantRegistry,
} from "@/features/engineering-plant-state/registry/plant-registry";

export { SEED_PLANT_TEMPLATES } from "@/features/engineering-plant-state/registry/seed-plant";

// Services
export {
  PlantStateService,
  plantStateService,
  buildPlantStateReportFromOptimization,
} from "@/features/engineering-plant-state/services/plant-state.service";
