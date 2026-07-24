import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import { CANONICAL_BOILER_COUNT } from "@/features/engineering-plant-state/constants/plant-state-config";
import { buildComponentState } from "@/features/engineering-plant-state/shared/component-state.helper";
import type {
  BoilerState,
  PlantTemplate,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Builds a single boiler state from template and optimization report. */
export function buildBoilerState(
  template: PlantTemplate,
  report: EngineeringOptimizationReport,
  boilerNumber: number
): BoilerState {
  const base = buildComponentState(template, report);

  return {
    ...base,
    code: template.code,
    name: template.title,
    boilerNumber,
    loadPercent: null,
    metadata: {
      ...base.metadata,
      boilerNumber,
    },
  };
}

/** Builds all boiler states from registry templates and optimization report. */
export function buildAllBoilerStates(
  report: EngineeringOptimizationReport,
  templates: PlantTemplate[]
): BoilerState[] {
  const boilerTemplates = templates
    .filter((t) => t.category === "BOILER" && t.componentType === "boiler")
    .slice(0, CANONICAL_BOILER_COUNT);

  return boilerTemplates.map((template, index) =>
    buildBoilerState(template, report, index + 1)
  );
}

export const boilerStateBuilder = {
  build: buildBoilerState,
  buildAll: buildAllBoilerStates,
};
