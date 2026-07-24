import { generateId } from "@/lib/core/utils/id";
import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import { SYSTEM_AREAS } from "@/features/digital-twin/constants/twin-config";
import type {
  DigitalEquipment,
  TopologyModel,
  TopologyNode,
  TwinTemplate,
} from "@/features/digital-twin/types/twin.types";

/** Area display names. */
const AREA_NAMES: Record<string, string> = {
  [SYSTEM_AREAS.BOILER]: "Boiler Area",
  [SYSTEM_AREAS.STEAM]: "Steam Area",
  [SYSTEM_AREAS.WATER]: "Water Treatment Area",
  [SYSTEM_AREAS.FUEL]: "Fuel Area",
  [SYSTEM_AREAS.AUXILIARY]: "Auxiliary Area",
  [SYSTEM_AREAS.UTILITY]: "Utility Area",
};

/** Builds engineering topology: Plant → Area → System → Equipment → Component. */
export function generateTopology(
  report: EngineeringPlantStateReport,
  equipment: DigitalEquipment[],
  templates: TwinTemplate[]
): { topology: TopologyModel; areaIds: Record<string, string>; systemIds: Record<string, string> } {
  const nodes: TopologyNode[] = [];
  const areaIds: Record<string, string> = {};
  const systemIds: Record<string, string> = {};

  const plantTemplate =
    templates.find((t) => t.category === "TOPOLOGY" && t.topologyLevel === "PLANT") ??
    templates.find((t) => t.category === "PLANT");

  const rootId = generateId();
  nodes.push({
    id: rootId,
    code: plantTemplate?.code ?? "DT-TOPOLOGY-001",
    name: report.plant.name,
    level: "PLANT",
    parentId: null,
    childIds: [],
    metadata: { sourcePlantCode: report.plant.code },
  });

  const areas = Object.values(SYSTEM_AREAS);
  const areaNodeIds: string[] = [];

  for (const area of areas) {
    const areaId = generateId();
    areaIds[area] = areaId;
    systemIds[area] = areaId;

    const areaEquipment = equipment.filter(
      (e) => (e.metadata?.systemArea as string) === area
    );
    const equipmentNodeIds = areaEquipment.map((e) => e.id);

    nodes.push({
      id: areaId,
      code: `DT-AREA-${area.toUpperCase()}`,
      name: AREA_NAMES[area] ?? area,
      level: "AREA",
      parentId: rootId,
      childIds: equipmentNodeIds,
      metadata: { systemArea: area },
    });

    areaNodeIds.push(areaId);

    nodes.push({
      id: `${areaId}-system`,
      code: `DT-SYSTEM-${area.toUpperCase()}`,
      name: `${AREA_NAMES[area] ?? area} System`,
      level: "SYSTEM",
      parentId: areaId,
      childIds: equipmentNodeIds,
      metadata: { systemArea: area },
    });

    for (const eq of areaEquipment) {
      nodes.push({
        id: eq.id,
        code: eq.code,
        name: eq.name,
        level: "EQUIPMENT",
        parentId: areaId,
        childIds: [],
        metadata: {
          equipmentType: eq.equipmentType,
          sourcePlantCode: eq.sourcePlantCode,
        },
      });
    }
  }

  nodes[0] = { ...nodes[0], childIds: areaNodeIds };

  return {
    topology: { rootId, nodes },
    areaIds,
    systemIds,
  };
}

export const topologyEngine = {
  generate: generateTopology,
};
