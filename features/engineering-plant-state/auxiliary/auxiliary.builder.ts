import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { buildComponentState } from "@/features/engineering-plant-state/shared/component-state.helper";
import type {
  AuxiliaryState,
  PlantTemplate,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Builds auxiliary equipment state from registry templates and optimization report. */
export function buildAuxiliaryState(
  report: EngineeringOptimizationReport,
  templates: PlantTemplate[]
): AuxiliaryState {
  const auxTemplates = templates.filter((t) => t.category === "AUXILIARY");

  const pumpTemplate =
    auxTemplates.find((t) => t.componentType === "feedwater_pump") ?? auxTemplates[0];
  const valveTemplates = auxTemplates.filter((t) => t.componentType === "valve");
  const blowerTemplates = auxTemplates.filter((t) => t.componentType === "blower");
  const fanTemplates = auxTemplates.filter((t) => t.componentType === "fan_id" || t.componentType === "fan_fd");
  const economizerTemplate =
    auxTemplates.find((t) => t.componentType === "economizer") ?? auxTemplates[6];

  return {
    feedwaterPump: buildComponentState(pumpTemplate, report),
    valves: valveTemplates.map((t) => buildComponentState(t, report)),
    blowers: blowerTemplates.map((t) => buildComponentState(t, report)),
    fans: fanTemplates.map((t) => buildComponentState(t, report)),
    economizer: buildComponentState(economizerTemplate, report),
  };
}

export const auxiliaryBuilder = {
  build: buildAuxiliaryState,
};
