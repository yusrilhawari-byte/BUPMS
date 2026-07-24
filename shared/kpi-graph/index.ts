/**
 * Engineering KPI Dependency Graph — public API.
 * Foundation only — metadata and traversal, no calculations.
 */

export type {
  EngineeringKPINode,
  EngineeringRelationship,
  EngineeringKPIGraph,
  RelationshipType,
  RelationshipStrength,
  RelationshipDirection,
  RelationshipCapabilityMetadata,
  GraphQueryOptions,
  GraphPath,
  DependencyQueryResult,
  AffectedKpisResult,
  RootCandidateResult,
  BusinessCriticalPathResult,
} from "./types";

export {
  RELATIONSHIP_TYPES,
  RELATIONSHIP_TYPE_LABELS,
  RELATIONSHIP_STRENGTHS,
  RELATIONSHIP_STRENGTH_LABELS,
  RELATIONSHIP_STRENGTH_WEIGHT,
  RELATIONSHIP_DIRECTIONS,
  UPSTREAM_RELATIONSHIP_TYPES,
  DOWNSTREAM_RELATIONSHIP_TYPES,
  isRelationshipType,
  compareRelationshipStrength,
  meetsMinimumStrength,
} from "./relationship";

export {
  FULL_RELATIONSHIP_CAPABILITIES,
  CORRELATION_RELATIONSHIP_CAPABILITIES,
  BUSINESS_RELATIONSHIP_CAPABILITIES,
  PLANNED_RELATIONSHIP_CAPABILITIES,
} from "./metadata";

export {
  createGraphNodeFromKpi,
  createSupplementalGraphNode,
  getNodeById,
  getNodeByKpiId,
  getBusinessCriticalNodes,
  getNodesByDiscipline,
} from "./node";

export {
  createRelationship,
  getEdgeById,
  getOutgoingEdges,
  getIncomingEdges,
  resolveEdgeNeighbor,
} from "./edge";
export type { CreateRelationshipInput } from "./edge";

export { createGraph, validateGraph, getGraphStats } from "./graph";

export {
  SUPPLEMENTAL_GRAPH_NODES,
  mapKpiToGraphNode,
  mapKpisToGraphNodes,
  mapKpiListToGraphNodes,
  getSupplementalGraphNode,
  resolveGraphNode,
  buildGraphNodes,
} from "./mapping";

export {
  ENGINEERING_KPI_GRAPH,
  ENGINEERING_GRAPH_EDGES,
  ENGINEERING_GRAPH_NODE_COUNT,
  ENGINEERING_GRAPH_EDGE_COUNT,
} from "./engineering-graph";

export {
  KPI_GRAPH_REGISTRY,
  DEFAULT_KPI_GRAPH_ID,
  getGraphById,
  getDefaultGraph,
  getAllGraphIds,
  hasGraph,
} from "./registry";

export {
  getUpstreamKPIs,
  getDownstreamKPIs,
  findDependencies,
  findAffectedKPIs,
  findRootCandidates,
  findBusinessCriticalPath,
  getDirectRelationships,
} from "./query";
