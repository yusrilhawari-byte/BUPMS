/**
 * Reasoning graph edge builders and lookup.
 */

import type {
  EngineeringReasoningGraph,
  ReasoningGraphEdge,
  ReasoningRegistryEdge,
} from "./types";

export function createEdgeFromRegistry(
  registryEdge: ReasoningRegistryEdge
): ReasoningGraphEdge {
  return {
    id: registryEdge.id,
    source: registryEdge.source,
    target: registryEdge.target,
    edgeType: registryEdge.edgeType,
    strength: registryEdge.strength,
    confidence: registryEdge.confidence,
    description: registryEdge.description,
    registryId: registryEdge.id,
    chainId: registryEdge.chainId,
  };
}

export function createDynamicEdge(
  id: string,
  source: string,
  target: string,
  edgeType: ReasoningGraphEdge["edgeType"],
  description: string,
  strength: ReasoningGraphEdge["strength"] = "medium",
  confidence = 75
): ReasoningGraphEdge {
  return {
    id,
    source,
    target,
    edgeType,
    strength,
    confidence,
    description,
  };
}

export function getEdgeById(
  graph: EngineeringReasoningGraph,
  edgeId: string
): ReasoningGraphEdge | undefined {
  return graph.edges.find((e) => e.id === edgeId);
}

export function getOutgoingEdges(
  graph: EngineeringReasoningGraph,
  nodeId: string
): ReasoningGraphEdge[] {
  return graph.edges.filter((e) => e.source === nodeId);
}

export function getIncomingEdges(
  graph: EngineeringReasoningGraph,
  nodeId: string
): ReasoningGraphEdge[] {
  return graph.edges.filter((e) => e.target === nodeId);
}

export function resolveEdgeTarget(
  edge: ReasoningGraphEdge,
  fromNodeId: string
): string | undefined {
  if (edge.source === fromNodeId) return edge.target;
  if (edge.target === fromNodeId) return edge.source;
  return undefined;
}

export function mergeEdges(
  existing: ReasoningGraphEdge[],
  incoming: ReasoningGraphEdge[]
): ReasoningGraphEdge[] {
  const map = new Map(existing.map((e) => [e.id, e]));
  for (const edge of incoming) {
    if (!map.has(edge.id)) map.set(edge.id, edge);
  }
  return [...map.values()];
}
