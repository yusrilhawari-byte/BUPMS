/**
 * Engineering Reasoning Graph query API.
 */

import {
  findAffectedCapabilities,
  findAffectedKPIs,
  findDownstream,
  findShortestReasoningPath,
  findUpstream,
} from "./path-finder";
import {
  findBusinessImpactPath,
  findCriticalPath,
  findRecommendationPath,
} from "./critical-path";
import { buildEngineeringReasoningGraph } from "./reasoning-graph";
import type {
  CriticalPath,
  EngineeringReasoningGraph,
  ReasoningChain,
  ReasoningGraphInput,
  ReasoningGraphNode,
  ReasoningGraphPath,
  ReasoningGraphQueryOptions,
} from "./types";

let lastGraph: EngineeringReasoningGraph | null = null;

export function buildEngineeringReasoningGraphQuery(
  input: ReasoningGraphInput
): EngineeringReasoningGraph {
  const graph = buildEngineeringReasoningGraph(input);
  lastGraph = graph;
  return graph;
}

function requireGraph(
  graph?: EngineeringReasoningGraph
): EngineeringReasoningGraph {
  const g = graph ?? lastGraph;
  if (!g) {
    throw new Error(
      "No reasoning graph available. Call buildEngineeringReasoningGraph() first."
    );
  }
  return g;
}

export function findUpstreamQuery(
  nodeId: string,
  graph?: EngineeringReasoningGraph,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  return findUpstream(requireGraph(graph), nodeId, options);
}

export function findDownstreamQuery(
  nodeId: string,
  graph?: EngineeringReasoningGraph,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  return findDownstream(requireGraph(graph), nodeId, options);
}

export function findCriticalPathQuery(
  graph?: EngineeringReasoningGraph
): CriticalPath[] {
  return findCriticalPath(requireGraph(graph));
}

export function findShortestReasoningPathQuery(
  sourceId: string,
  targetId: string,
  graph?: EngineeringReasoningGraph,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphPath | null {
  return findShortestReasoningPath(
    requireGraph(graph),
    sourceId,
    targetId,
    options
  );
}

export function findBusinessImpactPathQuery(
  graph?: EngineeringReasoningGraph
): CriticalPath[] {
  return findBusinessImpactPath(requireGraph(graph));
}

export function findRecommendationPathQuery(
  graph?: EngineeringReasoningGraph
): ReasoningChain[] {
  return findRecommendationPath(requireGraph(graph));
}

export function findAffectedKPIsQuery(
  nodeId: string,
  graph?: EngineeringReasoningGraph,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  return findAffectedKPIs(requireGraph(graph), nodeId, options);
}

export function findAffectedCapabilitiesQuery(
  nodeId: string,
  graph?: EngineeringReasoningGraph,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  return findAffectedCapabilities(requireGraph(graph), nodeId, options);
}
