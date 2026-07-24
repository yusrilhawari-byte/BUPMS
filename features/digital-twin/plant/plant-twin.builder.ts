import { generateId } from "@/lib/core/utils/id";
import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import type {
  DigitalEquipment,
  DigitalPlant,
  SynchronizationSummary,
  TopologyModel,
  TwinRelationship,
  TwinSynchronizedState,
  TwinTemplate,
} from "@/features/digital-twin/types/twin.types";
import { DEFAULT_TWIN_PLANT_CODE } from "@/features/digital-twin/constants/twin-config";
import { mapToSynchronizedState } from "@/features/digital-twin/shared/twin-state.mapper";

/** Builds plant-level synchronized state from report. */
export function buildPlantTwinState(
  report: EngineeringPlantStateReport
): TwinSynchronizedState {
  return mapToSynchronizedState(
    report.plant.status,
    report.overallHealth,
    report.confidence,
    report.plant.intelligence
  );
}

/** Assembles DigitalPlant root object. */
export function buildDigitalPlant(
  report: EngineeringPlantStateReport,
  equipment: DigitalEquipment[],
  topology: TopologyModel,
  relationships: TwinRelationship[],
  synchronization: SynchronizationSummary,
  templates: TwinTemplate[]
): DigitalPlant {
  const plantTemplate =
    templates.find((t) => t.code === DEFAULT_TWIN_PLANT_CODE) ??
    templates.find((t) => t.category === "PLANT") ??
    templates[0];

  return {
    id: generateId(),
    code: plantTemplate?.code ?? DEFAULT_TWIN_PLANT_CODE,
    name: `${report.plant.name} Digital Twin`,
    topology,
    equipment,
    relationships,
    state: buildPlantTwinState(report),
    health: report.overallHealth,
    confidence: report.confidence,
    synchronization,
    metadata: {
      sourcePlantCode: report.plant.code,
      sourcePlantId: report.plant.id,
      componentCount: report.plant.componentCount,
      engineeringHealth: report.engineeringHealth,
      operationalReadiness: report.operationalReadiness,
      optimization: report.optimization,
      sourceReportTimestamp: report.timestamp,
    },
  };
}

export const plantTwinBuilder = {
  build: buildDigitalPlant,
  buildState: buildPlantTwinState,
};
