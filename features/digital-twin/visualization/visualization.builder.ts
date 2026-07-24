import { generateId } from "@/lib/core/utils/id";
import type {
  DigitalEquipment,
  TopologyModel,
  TwinRelationship,
  TwinTemplate,
  VisualizationEdge,
  VisualizationLayer,
  VisualizationModel,
  VisualizationNode,
} from "@/features/digital-twin/types/twin.types";
import {
  VISUALIZATION_COORDINATE_SPACING,
  VISUALIZATION_LAYER_ORDER,
} from "@/features/digital-twin/constants/twin-config";

/** Assigns coordinates to visualization nodes by level and index. */
function assignCoordinates(
  level: VisualizationNode["level"],
  index: number
): { x: number; y: number; z: number } {
  const layerOffset = VISUALIZATION_LAYER_ORDER[level.toLowerCase() as keyof typeof VISUALIZATION_LAYER_ORDER] ?? 3;
  return {
    x: index * VISUALIZATION_COORDINATE_SPACING.x,
    y: layerOffset * VISUALIZATION_COORDINATE_SPACING.y,
    z: VISUALIZATION_COORDINATE_SPACING.z,
  };
}

/** Builds pure visualization model from twin data (no React/SVG/Canvas). */
export function buildVisualizationModel(
  topology: TopologyModel,
  equipment: DigitalEquipment[],
  relationships: TwinRelationship[],
  templates: TwinTemplate[]
): VisualizationModel {
  const visualTemplates = templates.filter((t) => t.category === "VISUAL");
  const nodes: VisualizationNode[] = [];
  const edges: VisualizationEdge[] = [];
  const layers: VisualizationLayer[] = [];

  const levelGroups = new Map<string, typeof topology.nodes>();
  for (const node of topology.nodes) {
    const group = node.level;
    const list = levelGroups.get(group) ?? [];
    list.push(node);
    levelGroups.set(group, list);
  }

  let nodeIndex = 0;
  for (const [level, groupNodes] of levelGroups) {
    const layerTemplate = visualTemplates.find((t) => t.topologyLevel === level);
    const layerNodeIds: string[] = [];

    for (const node of groupNodes) {
      const eq = equipment.find((e) => e.id === node.id);
      const stateIndicator = eq?.state.status ?? "NORMAL";
      const health = eq?.state.health ?? 75;
      const confidence = eq?.state.confidence ?? 70;

      nodes.push({
        id: node.id,
        label: node.name,
        level: node.level,
        group: (node.metadata?.systemArea as string) ?? level.toLowerCase(),
        stateIndicator,
        health,
        confidence,
        coordinates: assignCoordinates(node.level, nodeIndex++),
      });
      layerNodeIds.push(node.id);
    }

    layers.push({
      id: generateId(),
      name: layerTemplate?.title ?? `${level} Layer`,
      nodeIds: layerNodeIds,
      visible: true,
      order: VISUALIZATION_LAYER_ORDER[level.toLowerCase() as keyof typeof VISUALIZATION_LAYER_ORDER] ?? 3,
    });
  }

  for (const rel of relationships) {
    edges.push({
      id: generateId(),
      sourceId: rel.sourceId,
      targetId: rel.targetId,
      relationshipType: rel.type,
      label: rel.label,
    });
  }

  return {
    nodes,
    edges,
    layers,
    metadata: {
      nodeCount: nodes.length,
      edgeCount: edges.length,
      layerCount: layers.length,
      modelType: "pure-data",
    },
  };
}

export const visualizationBuilder = {
  build: buildVisualizationModel,
};
