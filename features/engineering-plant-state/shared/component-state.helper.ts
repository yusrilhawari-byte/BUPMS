import { generateId } from "@/lib/core/utils/id";
import type { EngineeringOptimizationReport } from "@/features/engineering-ai-optimization/types/optimization.types";
import type {
  PlantComponentState,
  PlantTemplate,
} from "@/features/engineering-plant-state/types/plant-state.types";
import {
  healthToStatus,
  mapIntelligence,
  resolveConfidence,
  resolveHealth,
} from "@/features/engineering-plant-state/shared/intelligence-mapper";

/** Converts a plant template and optimization report into a component state. */
export function buildComponentState(
  template: PlantTemplate,
  report: EngineeringOptimizationReport
): PlantComponentState {
  const health = resolveHealth(report, template);
  const confidence = resolveConfidence(report, template, template.engineeringCategory);

  return {
    id: generateId(),
    code: template.code,
    name: template.title,
    status: healthToStatus(health),
    health,
    confidence,
    intelligence: mapIntelligence(report, template.engineeringCategory),
    metadata: {
      category: template.category,
      componentType: template.componentType,
      engineeringCategory: template.engineeringCategory,
    },
  };
}
