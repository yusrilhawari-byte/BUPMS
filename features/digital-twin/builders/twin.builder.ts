import { generateId } from "@/lib/core/utils/id";
import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import { SYSTEM_AREAS } from "@/features/digital-twin/constants/twin-config";
import { buildAllEquipmentTwins } from "@/features/digital-twin/equipment/equipment-twin.builder";
import { calculateTwinHealth } from "@/features/digital-twin/health/twin-health.engine";
import { buildDigitalPlant } from "@/features/digital-twin/plant/plant-twin.builder";
import { generateRelationships } from "@/features/digital-twin/relationship/relationship.engine";
import { twinRegistry } from "@/features/digital-twin/registry/twin-registry";
import { extractPlantComponentSources } from "@/features/digital-twin/shared/twin-state.mapper";
import { synchronizeEquipmentState } from "@/features/digital-twin/sync/state-sync.engine";
import { generateTopology } from "@/features/digital-twin/topology/topology.engine";
import type {
  DigitalTwinSnapshot,
  TwinTemplate,
} from "@/features/digital-twin/types/twin.types";
import { buildVisualizationModel } from "@/features/digital-twin/visualization/visualization.builder";

/** Pre-generates area and system identifiers for topology hierarchy. */
function generateAreaIds(): {
  areaIds: Record<string, string>;
  systemIds: Record<string, string>;
  plantTwinId: string;
} {
  const areaIds: Record<string, string> = {};
  const systemIds: Record<string, string> = {};

  for (const area of Object.values(SYSTEM_AREAS)) {
    const id = generateId();
    areaIds[area] = id;
    systemIds[area] = id;
  }

  return { areaIds, systemIds, plantTwinId: generateId() };
}

/** Builds complete digital twin snapshot from plant state report. */
export function buildDigitalTwinSnapshot(
  report: EngineeringPlantStateReport,
  templates?: TwinTemplate[]
): DigitalTwinSnapshot {
  const registry = templates ?? twinRegistry.list();
  const sources = extractPlantComponentSources(report);
  const { areaIds, systemIds, plantTwinId } = generateAreaIds();

  const equipment = buildAllEquipmentTwins(
    sources,
    registry,
    areaIds,
    systemIds,
    plantTwinId
  );

  const { topology } = generateTopology(report, equipment, registry);
  const synchronization = synchronizeEquipmentState(equipment, sources);
  const relationships = generateRelationships(topology, equipment, registry);
  const health = calculateTwinHealth(
    report,
    equipment,
    topology,
    relationships,
    synchronization
  );
  const visualization = buildVisualizationModel(
    topology,
    equipment,
    relationships,
    registry
  );
  const digitalPlant = buildDigitalPlant(
    report,
    equipment,
    topology,
    relationships,
    synchronization,
    registry
  );

  return {
    digitalPlant,
    equipment,
    topology,
    relationships,
    synchronization,
    visualization,
    health,
    integrity: health.integrity,
    freshness: health.freshness,
  };
}

export const twinBuilder = {
  build: buildDigitalTwinSnapshot,
};
