import { generateId } from "@/lib/core/utils/id";
import type {
  DigitalEquipment,
  PlantComponentSource,
  TwinTemplate,
} from "@/features/digital-twin/types/twin.types";
import { mapToSynchronizedState } from "@/features/digital-twin/shared/twin-state.mapper";

/** Resolves twin template for a plant component source. */
function resolveTemplate(
  source: PlantComponentSource,
  templates: TwinTemplate[]
): TwinTemplate | null {
  return (
    templates.find(
      (t) =>
        t.equipmentType === source.equipmentType &&
        t.systemArea === source.systemArea &&
        t.category !== "TOPOLOGY" &&
        t.category !== "RELATION" &&
        t.category !== "VISUAL"
    ) ??
    templates.find((t) => t.equipmentType === source.equipmentType) ??
    null
  );
}

/** Builds a single digital equipment twin from plant component source. */
export function buildEquipmentTwin(
  source: PlantComponentSource,
  templates: TwinTemplate[],
  parentId: string | null,
  systemId: string | null,
  areaId: string | null
): DigitalEquipment {
  const template = resolveTemplate(source, templates);
  const twinCode = template?.code ?? `DT-${source.code}`;

  return {
    id: generateId(),
    code: twinCode,
    name: `${source.name} Twin`,
    equipmentType: source.equipmentType,
    parentId,
    systemId,
    areaId,
    state: mapToSynchronizedState(
      source.status,
      source.health,
      source.confidence,
      source.intelligence
    ),
    sourcePlantCode: source.code,
    metadata: {
      sourceId: source.id,
      systemArea: source.systemArea,
      templateCode: template?.code ?? null,
      ...source.metadata,
    },
  };
}

/** Builds all digital equipment twins from plant component sources. */
export function buildAllEquipmentTwins(
  sources: PlantComponentSource[],
  templates: TwinTemplate[],
  areaIds: Record<string, string>,
  systemIds: Record<string, string>,
  plantTwinId: string
): DigitalEquipment[] {
  return sources.map((source) => {
    const areaId = areaIds[source.systemArea] ?? plantTwinId;
    const systemId = systemIds[source.systemArea] ?? areaId;
    return buildEquipmentTwin(source, templates, systemId, systemId, areaId);
  });
}

export const equipmentTwinBuilder = {
  build: buildEquipmentTwin,
  buildAll: buildAllEquipmentTwins,
};
