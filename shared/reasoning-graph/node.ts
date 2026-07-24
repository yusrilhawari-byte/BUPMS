/**
 * Reasoning graph node builders and lookup.
 */

import { getKpiById } from "../kpi/registry";
import type {
  EngineeringReasoningGraph,
  ReasoningGraphNode,
  ReasoningNodeType,
  ReasoningRegistryNode,
} from "./types";

export function createNodeFromRegistry(
  registryNode: ReasoningRegistryNode,
  overrides?: Partial<ReasoningGraphNode>
): ReasoningGraphNode {
  return {
    id: registryNode.id,
    nodeType: registryNode.nodeType,
    label: registryNode.label,
    description: registryNode.description,
    sourceRef: registryNode.sourceRef,
    disciplineId: registryNode.disciplineId,
    active: false,
    ...overrides,
  };
}

export function createKpiNode(
  kpiId: string,
  overrides?: Partial<ReasoningGraphNode>
): ReasoningGraphNode | null {
  const kpi = getKpiById(kpiId);
  if (!kpi) return null;
  return {
    id: `kpi-${kpi.id}`,
    nodeType: "kpi",
    label: kpi.title,
    description: kpi.description,
    sourceRef: kpi.id,
    disciplineId: kpi.discipline,
    active: false,
    ...overrides,
  };
}

export function createCapabilityNode(
  capabilityId: string,
  title: string,
  disciplineId: string,
  overrides?: Partial<ReasoningGraphNode>
): ReasoningGraphNode {
  return {
    id: `cap-${capabilityId}`,
    nodeType: "capability",
    label: title,
    description: `Engineering capability: ${title}`,
    sourceRef: capabilityId,
    disciplineId,
    active: false,
    ...overrides,
  };
}

export function createFindingNode(
  findingId: string,
  title: string,
  description: string,
  disciplineId?: string,
  overrides?: Partial<ReasoningGraphNode>
): ReasoningGraphNode {
  return {
    id: `finding-${findingId}`,
    nodeType: "finding",
    label: title,
    description,
    disciplineId,
    active: true,
    ...overrides,
  };
}

export function createRecommendationNode(
  recId: string,
  title: string,
  description: string,
  disciplineId?: string,
  overrides?: Partial<ReasoningGraphNode>
): ReasoningGraphNode {
  return {
    id: `rec-${recId}`,
    nodeType: "recommendation",
    label: title,
    description,
    disciplineId,
    active: true,
    ...overrides,
  };
}

export function createSignalNode(
  signalCode: string,
  title: string,
  description: string,
  overrides?: Partial<ReasoningGraphNode>
): ReasoningGraphNode {
  return {
    id: `signal-${signalCode}`,
    nodeType: "signal",
    label: title,
    description,
    sourceRef: signalCode,
    active: true,
    ...overrides,
  };
}

export function createBusinessImpactNode(
  id: string,
  label: string,
  description: string
): ReasoningGraphNode {
  return {
    id: `business-${id}`,
    nodeType: "business-impact",
    label,
    description,
    active: false,
  };
}

export function getNodeById(
  graph: EngineeringReasoningGraph,
  nodeId: string
): ReasoningGraphNode | undefined {
  return graph.nodes.find(
    (n) => n.id === nodeId || n.sourceRef === nodeId
  );
}

export function getNodesByType(
  graph: EngineeringReasoningGraph,
  nodeType: ReasoningNodeType
): ReasoningGraphNode[] {
  return graph.nodes.filter((n) => n.nodeType === nodeType);
}

export function getActiveNodes(
  graph: EngineeringReasoningGraph
): ReasoningGraphNode[] {
  return graph.nodes.filter((n) => n.active);
}

export function mergeNodes(
  existing: ReasoningGraphNode[],
  incoming: ReasoningGraphNode[]
): ReasoningGraphNode[] {
  const map = new Map(existing.map((n) => [n.id, n]));
  for (const node of incoming) {
    const prev = map.get(node.id);
    map.set(node.id, prev ? { ...prev, ...node, active: prev.active || node.active } : node);
  }
  return [...map.values()];
}
