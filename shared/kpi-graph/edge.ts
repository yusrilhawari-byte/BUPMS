/**
 * Graph edge builders and lookup helpers.
 */

import type { RelationshipCapabilityMetadata } from "./types";
import type {
  EngineeringKPIGraph,
  EngineeringRelationship,
  RelationshipDirection,
  RelationshipStrength,
  RelationshipType,
} from "./types";

export type CreateRelationshipInput = {
  id: string;
  source: string;
  target: string;
  relationshipType: RelationshipType;
  strength: RelationshipStrength;
  confidence: number;
  direction?: RelationshipDirection;
  description: string;
  metadata: RelationshipCapabilityMetadata;
  applicableEquipment?: string[];
};

export function createRelationship(
  input: CreateRelationshipInput
): EngineeringRelationship {
  return {
    id: input.id,
    source: input.source,
    target: input.target,
    relationshipType: input.relationshipType,
    strength: input.strength,
    confidence: input.confidence,
    direction: input.direction ?? "forward",
    description: input.description,
    metadata: input.metadata,
    applicableEquipment: input.applicableEquipment,
  };
}

export function getEdgeById(
  graph: EngineeringKPIGraph,
  edgeId: string
): EngineeringRelationship | undefined {
  return graph.edges.find((edge) => edge.id === edgeId);
}

export function getOutgoingEdges(
  graph: EngineeringKPIGraph,
  nodeId: string
): EngineeringRelationship[] {
  return graph.edges.filter(
    (edge) =>
      edge.source === nodeId ||
      (edge.direction === "bidirectional" && edge.target === nodeId)
  );
}

export function getIncomingEdges(
  graph: EngineeringKPIGraph,
  nodeId: string
): EngineeringRelationship[] {
  return graph.edges.filter(
    (edge) =>
      edge.target === nodeId ||
      (edge.direction === "bidirectional" && edge.source === nodeId)
  );
}

export function resolveEdgeNeighbor(
  edge: EngineeringRelationship,
  fromNodeId: string
): string | undefined {
  if (edge.direction === "bidirectional") {
    if (edge.source === fromNodeId) return edge.target;
    if (edge.target === fromNodeId) return edge.source;
    return undefined;
  }
  if (edge.direction === "reverse") {
    if (edge.target === fromNodeId) return edge.source;
    return undefined;
  }
  if (edge.source === fromNodeId) return edge.target;
  return undefined;
}
