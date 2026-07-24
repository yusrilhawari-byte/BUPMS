import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { buildComponentState } from "@/features/engineering-plant-state/shared/component-state.helper";
import type {
  FuelSystemState,
  PlantTemplate,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Builds fuel system state from registry templates and optimization report. */
export function buildFuelSystemState(
  report: EngineeringOptimizationReport,
  templates: PlantTemplate[]
): FuelSystemState {
  const fuelTemplates = templates.filter((t) => t.category === "FUEL");

  const gasTemplate =
    fuelTemplates.find((t) => t.componentType === "gas_regulator") ?? fuelTemplates[0];
  const consumptionTemplate =
    fuelTemplates.find((t) => t.componentType === "fuel_consumption") ?? fuelTemplates[1];
  const combustionTemplate =
    fuelTemplates.find((t) => t.componentType === "combustion") ?? fuelTemplates[2];

  return {
    gasSystem: buildComponentState(gasTemplate, report),
    fuelConsumption: buildComponentState(consumptionTemplate, report),
    combustion: buildComponentState(combustionTemplate, report),
  };
}

export const fuelSystemBuilder = {
  build: buildFuelSystemState,
};
