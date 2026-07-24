/**
 * Engineering Reasoning Graph — public API.
 * Permanent engineering knowledge graph — no KPI calculations.
 */

export type {
  ReasoningNodeType,
  ReasoningEdgeType,
  ReasoningEdgeStrength,
  ReasoningGraphNode,
  ReasoningGraphEdge,
  ReasoningChain,
  CriticalPath,
  ReasoningGraphPath,
  ReasoningGraphQueryOptions,
  ReasoningRegistryNode,
  ReasoningRegistryEdge,
  ReasoningRegistryChain,
  ReasoningGraphAiMetadata,
  ReasoningGraphHistorianMetadata,
  ReasoningGraphDigitalTwinMetadata,
  EngineeringReasoningGraph,
  ReasoningGraphInput,
} from "./types";

export {
  REASONING_GRAPH_CAPABILITIES,
  REASONING_GRAPH_MODULE_METADATA,
  FULL_GRAPH_EDGE_CAPABILITIES,
} from "./metadata";
export type { ReasoningGraphCapabilityMetadata } from "./metadata";

export {
  REASONING_GRAPH_REGISTRY_NODES,
  REASONING_GRAPH_REGISTRY_EDGES,
  REASONING_GRAPH_REGISTRY_CHAINS,
  getRegistryNodeById,
  getRegistryEdgesByChain,
  getRegistryChainById,
} from "./registry";

export {
  REASONING_EDGE_TYPES,
  REASONING_EDGE_TYPE_LABELS,
  REASONING_EDGE_STRENGTHS,
  REASONING_EDGE_STRENGTH_WEIGHT,
  UPSTREAM_EDGE_TYPES,
  DOWNSTREAM_EDGE_TYPES,
  compareEdgeStrength,
  meetsMinimumEdgeStrength,
  pathStrengthFromEdges,
} from "./relationship";

export {
  createNodeFromRegistry,
  createKpiNode,
  createCapabilityNode,
  createFindingNode,
  createRecommendationNode,
  createSignalNode,
  createBusinessImpactNode,
  getNodeById,
  getNodesByType,
  getActiveNodes,
  mergeNodes,
} from "./node";

export {
  createEdgeFromRegistry,
  createDynamicEdge,
  getEdgeById,
  getOutgoingEdges,
  getIncomingEdges,
  resolveEdgeTarget,
  mergeEdges,
} from "./edge";

export {
  collectRegistryNodes,
  collectRegistryEdges,
  collectDynamicNodes,
  collectDynamicEdges,
  buildGraphFromInput,
  mapToHistorian,
  mapToDigitalTwin,
  mapToReports,
} from "./mapping";

export { buildEngineeringReasoningGraph } from "./reasoning-graph";

export {
  buildReasoningChains,
  extractAffectedDisciplines,
  extractAffectedKPIs,
  extractAffectedAssets,
  computeGraphConfidence,
} from "./critical-path";

export {
  findUpstreamQuery as findUpstream,
  findDownstreamQuery as findDownstream,
  findCriticalPathQuery as findCriticalPath,
  findShortestReasoningPathQuery as findShortestReasoningPath,
  findBusinessImpactPathQuery as findBusinessImpactPath,
  findRecommendationPathQuery as findRecommendationPath,
  findAffectedKPIsQuery as findAffectedKPIs,
  findAffectedCapabilitiesQuery as findAffectedCapabilities,
  buildEngineeringReasoningGraphQuery,
} from "./query";
