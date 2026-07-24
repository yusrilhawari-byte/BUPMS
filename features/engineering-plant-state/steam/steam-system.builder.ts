import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { buildComponentState } from "@/features/engineering-plant-state/shared/component-state.helper";
import type {
  PlantTemplate,
  SteamSystemState,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Builds steam system state from registry templates and optimization report. */
export function buildSteamSystemState(
  report: EngineeringOptimizationReport,
  templates: PlantTemplate[]
): SteamSystemState {
  const steamTemplates = templates.filter((t) => t.category === "STEAM");

  const headerTemplate =
    steamTemplates.find((t) => t.componentType === "steam_header") ?? steamTemplates[0];
  const distributionTemplate =
    steamTemplates.find((t) => t.componentType === "steam_distribution") ?? steamTemplates[1];
  const demandTemplate =
    steamTemplates.find((t) => t.componentType === "steam_demand") ?? steamTemplates[2];

  return {
    header: buildComponentState(headerTemplate, report),
    distribution: buildComponentState(distributionTemplate, report),
    demand: buildComponentState(demandTemplate, report),
  };
}

export const steamSystemBuilder = {
  build: buildSteamSystemState,
};
