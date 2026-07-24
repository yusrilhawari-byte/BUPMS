import { generateId } from "@/lib/core/utils/id";
import type {
  DigitalEquipment,
  TopologyModel,
  TwinRelationship,
  TwinTemplate,
} from "@/features/digital-twin/types/twin.types";

/** Flow relationship pairs by equipment type. */
const FLOW_PAIRS: Array<[string, string]> = [
  ["FEEDWATER", "BOILER"],
  ["BOILER", "STEAM_HEADER"],
  ["STEAM_HEADER", "STEAM_DISTRIBUTION"],
  ["STEAM_DISTRIBUTION", "STEAM_DEMAND"],
  ["GAS_SYSTEM", "COMBUSTION"],
  ["COMBUSTION", "BOILER"],
  ["SOFTENER", "FEEDWATER"],
  ["DEAERATOR", "FEEDWATER"],
  ["PUMP", "FEEDWATER"],
];

/** Generates engineering relationships between twin entities. */
export function generateRelationships(
  topology: TopologyModel,
  equipment: DigitalEquipment[],
  templates: TwinTemplate[]
): TwinRelationship[] {
  const relationships: TwinRelationship[] = [];
  const relationTemplates = templates.filter((t) => t.category === "RELATION");

  const parentChildTemplate = relationTemplates.find((t) => t.code.includes("RELATION-001"));
  const flowTemplate = relationTemplates.find((t) => t.code.includes("RELATION-002"));
  const dependencyTemplate = relationTemplates.find((t) => t.code.includes("RELATION-003"));

  // Parent-child from topology hierarchy
  for (const node of topology.nodes) {
    if (node.parentId) {
      relationships.push({
        id: generateId(),
        type: "PARENT_CHILD",
        sourceId: node.parentId,
        targetId: node.id,
        label: parentChildTemplate?.title ?? "Parent-Child",
        metadata: { templateCode: parentChildTemplate?.code },
      });
    }
  }

  // Flow relationships between equipment types
  const equipmentByType = new Map<string, DigitalEquipment[]>();
  for (const eq of equipment) {
    const list = equipmentByType.get(eq.equipmentType) ?? [];
    list.push(eq);
    equipmentByType.set(eq.equipmentType, list);
  }

  for (const [sourceType, targetType] of FLOW_PAIRS) {
    const sources = equipmentByType.get(sourceType) ?? [];
    const targets = equipmentByType.get(targetType) ?? [];
    if (sources.length > 0 && targets.length > 0) {
      relationships.push({
        id: generateId(),
        type: "FLOW",
        sourceId: sources[0].id,
        targetId: targets[0].id,
        label: flowTemplate?.title ?? `${sourceType} → ${targetType}`,
        metadata: {
          templateCode: flowTemplate?.code,
          flowType: `${sourceType}_TO_${targetType}`,
        },
      });
    }
  }

  // Dependency: boilers depend on fuel and water
  const boilers = equipmentByType.get("BOILER") ?? [];
  const gasSystems = equipmentByType.get("GAS_SYSTEM") ?? [];
  const feedwaters = equipmentByType.get("FEEDWATER") ?? [];

  for (const boiler of boilers) {
    if (gasSystems.length > 0) {
      relationships.push({
        id: generateId(),
        type: "DEPENDENCY",
        sourceId: boiler.id,
        targetId: gasSystems[0].id,
        label: dependencyTemplate?.title ?? "Fuel Dependency",
        metadata: { dependencyType: "FUEL" },
      });
    }
    if (feedwaters.length > 0) {
      relationships.push({
        id: generateId(),
        type: "DEPENDENCY",
        sourceId: boiler.id,
        targetId: feedwaters[0].id,
        label: dependencyTemplate?.title ?? "Water Dependency",
        metadata: { dependencyType: "WATER" },
      });
    }
  }

  // Communication: utilities communicate with all areas
  const utilities = equipmentByType.get("UTILITY") ?? [];
  const areaNodes = topology.nodes.filter((n) => n.level === "AREA");
  for (const utility of utilities) {
    for (const area of areaNodes.slice(0, 2)) {
      relationships.push({
        id: generateId(),
        type: "COMMUNICATION",
        sourceId: utility.id,
        targetId: area.id,
        label: "Utility Communication",
        metadata: { communicationType: "MONITORING" },
      });
    }
  }

  // Engineering relationships: economizer to boiler
  const economizers = equipmentByType.get("ECONOMIZER") ?? [];
  if (economizers.length > 0 && boilers.length > 0) {
    relationships.push({
      id: generateId(),
      type: "ENGINEERING",
      sourceId: economizers[0].id,
      targetId: boilers[0].id,
      label: "Heat Recovery Engineering Link",
      metadata: { engineeringType: "HEAT_RECOVERY" },
    });
  }

  return relationships;
}

export const relationshipEngine = {
  generate: generateRelationships,
};
