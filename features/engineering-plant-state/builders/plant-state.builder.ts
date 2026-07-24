import { generateId } from "@/lib/core/utils/id";
import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import {
  DEFAULT_PLANT_CODE,
  DEFAULT_PLANT_NAME,
} from "@/features/engineering-plant-state/constants/plant-state-config";
import { buildAllBoilerStates } from "@/features/engineering-plant-state/boiler/boiler-state.builder";
import { buildAuxiliaryState } from "@/features/engineering-plant-state/auxiliary/auxiliary.builder";
import { buildFuelSystemState } from "@/features/engineering-plant-state/fuel/fuel-system.builder";
import { buildPlantHealthSummary } from "@/features/engineering-plant-state/health/plant-health.builder";
import { plantRegistry } from "@/features/engineering-plant-state/registry/plant-registry";
import { buildSteamSystemState } from "@/features/engineering-plant-state/steam/steam-system.builder";
import {
  emptyIntelligence,
  healthToStatus,
  mapIntelligence,
} from "@/features/engineering-plant-state/shared/intelligence-mapper";
import { buildUtilityState } from "@/features/engineering-plant-state/utility/utility-state.builder";
import { buildWaterTreatmentState } from "@/features/engineering-plant-state/water/water-treatment.builder";
import type {
  EngineeringPlantState,
  PlantState,
  PlantTemplate,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Builds root plant state object. */
export function buildPlantRootState(
  report: EngineeringOptimizationReport,
  componentCount: number,
  health: number,
  confidence: number
): PlantState {
  return {
    id: generateId(),
    code: DEFAULT_PLANT_CODE,
    name: DEFAULT_PLANT_NAME,
    status: healthToStatus(health),
    health,
    confidence,
    componentCount,
    intelligence: mapIntelligence(report, "general") ?? emptyIntelligence(),
  };
}

/** Builds complete canonical engineering plant state. */
export function buildEngineeringPlantState(
  report: EngineeringOptimizationReport,
  templates?: PlantTemplate[]
): EngineeringPlantState {
  const registry = templates ?? plantRegistry.list();

  const boilers = buildAllBoilerStates(report, registry);
  const steam = buildSteamSystemState(report, registry);
  const waterTreatment = buildWaterTreatmentState(report, registry);
  const fuelSystem = buildFuelSystemState(report, registry);
  const auxiliaries = buildAuxiliaryState(report, registry);
  const utilities = buildUtilityState(
    report,
    registry,
    boilers,
    steam,
    waterTreatment,
    fuelSystem,
    auxiliaries
  );
  const health = buildPlantHealthSummary(report, registry, utilities);

  const componentCount =
    boilers.length +
    3 + // steam
    4 + // water
    3 + // fuel
    1 +
    auxiliaries.valves.length +
    auxiliaries.blowers.length +
    auxiliaries.fans.length +
    1 + // aux pump + economizer
    utilities.components.length;

  const plant = buildPlantRootState(
    report,
    componentCount,
    health.overallHealth,
    health.confidenceScore
  );

  return {
    plant,
    boilers,
    steam,
    waterTreatment,
    fuelSystem,
    auxiliaries,
    utilities,
    health,
  };
}

export const plantStateBuilder = {
  build: buildEngineeringPlantState,
  buildRoot: buildPlantRootState,
};
