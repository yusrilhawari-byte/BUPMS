import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { buildComponentState } from "@/features/engineering-plant-state/shared/component-state.helper";
import type {
  PlantTemplate,
  WaterTreatmentState,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Builds water treatment state from registry templates and optimization report. */
export function buildWaterTreatmentState(
  report: EngineeringOptimizationReport,
  templates: PlantTemplate[]
): WaterTreatmentState {
  const waterTemplates = templates.filter((t) => t.category === "WATER");

  const softenerTemplate =
    waterTemplates.find((t) => t.componentType === "softener") ?? waterTemplates[0];
  const deaeratorTemplate =
    waterTemplates.find((t) => t.componentType === "deaerator") ?? waterTemplates[1];
  const feedwaterTemplate =
    waterTemplates.find((t) => t.componentType === "feedwater") ?? waterTemplates[2];
  const condensateTemplate =
    waterTemplates.find((t) => t.componentType === "condensate") ?? waterTemplates[3];

  return {
    softener: buildComponentState(softenerTemplate, report),
    deaerator: buildComponentState(deaeratorTemplate, report),
    feedwater: buildComponentState(feedwaterTemplate, report),
    condensate: buildComponentState(condensateTemplate, report),
  };
}

export const waterTreatmentBuilder = {
  build: buildWaterTreatmentState,
};
