import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { buildComponentState } from "@/features/engineering-plant-state/shared/component-state.helper";
import type {
  AuxiliaryState,
  BoilerState,
  FuelSystemState,
  PlantTemplate,
  SteamSystemState,
  UtilityState,
  WaterTreatmentState,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Collects all component states from plant subsystems. */
function collectAllComponents(
  boilers: BoilerState[],
  steam: SteamSystemState,
  waterTreatment: WaterTreatmentState,
  fuelSystem: FuelSystemState,
  auxiliaries: AuxiliaryState
) {
  return [
    ...boilers,
    steam.header,
    steam.distribution,
    steam.demand,
    waterTreatment.softener,
    waterTreatment.deaerator,
    waterTreatment.feedwater,
    waterTreatment.condensate,
    fuelSystem.gasSystem,
    fuelSystem.fuelConsumption,
    fuelSystem.combustion,
    auxiliaries.feedwaterPump,
    ...auxiliaries.valves,
    ...auxiliaries.blowers,
    ...auxiliaries.fans,
    auxiliaries.economizer,
  ];
}

/** Builds utility aggregate state from all plant subsystems. */
export function buildUtilityState(
  report: EngineeringOptimizationReport,
  templates: PlantTemplate[],
  boilers: BoilerState[],
  steam: SteamSystemState,
  waterTreatment: WaterTreatmentState,
  fuelSystem: FuelSystemState,
  auxiliaries: AuxiliaryState
): UtilityState {
  const utilityTemplates = templates.filter((t) => t.category === "UTILITY");
  const utilityComponents = utilityTemplates.map((t) => buildComponentState(t, report));

  const allComponents = collectAllComponents(
    boilers,
    steam,
    waterTreatment,
    fuelSystem,
    auxiliaries
  );

  const aggregateHealth =
    allComponents.length > 0
      ? Math.round(allComponents.reduce((s, c) => s + c.health, 0) / allComponents.length)
      : report.enterpriseOptimizationScore;

  const aggregateConfidence =
    allComponents.length > 0
      ? Math.round(allComponents.reduce((s, c) => s + c.confidence, 0) / allComponents.length)
      : 70;

  return {
    components: utilityComponents,
    aggregateHealth,
    aggregateConfidence,
  };
}

export const utilityStateBuilder = {
  build: buildUtilityState,
};
