/**
 * Reasoning graph path traversal.
 */

import { getIncomingEdges, getOutgoingEdges, resolveEdgeTarget } from "./edge";
import { getNodeById } from "./node";
import {
  DOWNSTREAM_EDGE_TYPES,
  meetsMinimumEdgeStrength,
  pathStrengthFromEdges,
  UPSTREAM_EDGE_TYPES,
} from "./relationship";
import type {
  EngineeringReasoningGraph,
  ReasoningGraphEdge,
  ReasoningGraphNode,
  ReasoningGraphPath,
  ReasoningGraphQueryOptions,
} from "./types";

const DEFAULT_MAX_DEPTH = 12;

function edgePassesFilter(
  edge: ReasoningGraphEdge,
  options?: ReasoningGraphQueryOptions
): boolean {
  if (options?.edgeTypes?.length && !options.edgeTypes.includes(edge.edgeType)) {
    return false;
  }
  if (options?.minConfidence !== undefined && edge.confidence < options.minConfidence) {
    return false;
  }
  if (
    options?.minStrength !== undefined &&
    !meetsMinimumEdgeStrength(edge.strength, options.minStrength)
  ) {
    return false;
  }
  return true;
}

function nodePassesFilter(
  node: ReasoningGraphNode | undefined,
  options?: ReasoningGraphQueryOptions
): boolean {
  if (!node) return false;
  if (options?.activeOnly && !node.active) return false;
  return true;
}

export function findUpstream(
  graph: EngineeringReasoningGraph,
  nodeId: string,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  const maxDepth = options?.maxDepth ?? DEFAULT_MAX_DEPTH;
  const visited = new Set<string>();
  const result: ReasoningGraphNode[] = [];
  const queue: Array<{ id: string; depth: number }> = [{ id: nodeId, depth: 0 }];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.depth >= maxDepth) continue;

    const incoming = getIncomingEdges(graph, current.id).filter((edge) => {
      if (!edgePassesFilter(edge, options)) return false;
      if (options?.edgeTypes?.length) return true;
      return UPSTREAM_EDGE_TYPES.includes(edge.edgeType);
    });

    for (const edge of incoming) {
      const parentId = edge.source;
      if (visited.has(parentId) || parentId === current.id) continue;
      visited.add(parentId);
      const node = getNodeById(graph, parentId);
      if (nodePassesFilter(node, options)) {
        result.push(node!);
        queue.push({ id: parentId, depth: current.depth + 1 });
      }
    }
  }

  return result;
}

export function findDownstream(
  graph: EngineeringReasoningGraph,
  nodeId: string,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  const maxDepth = options?.maxDepth ?? DEFAULT_MAX_DEPTH;
  const visited = new Set<string>();
  const result: ReasoningGraphNode[] = [];
  const queue: Array<{ id: string; depth: number }> = [{ id: nodeId, depth: 0 }];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.depth >= maxDepth) continue;

    const outgoing = getOutgoingEdges(graph, current.id).filter((edge) => {
      if (!edgePassesFilter(edge, options)) return false;
      if (options?.edgeTypes?.length) return true;
      return DOWNSTREAM_EDGE_TYPES.includes(edge.edgeType);
    });

    for (const edge of outgoing) {
      const childId = resolveEdgeTarget(edge, current.id);
      if (!childId || visited.has(childId) || childId === current.id) continue;
      visited.add(childId);
      const node = getNodeById(graph, childId);
      if (nodePassesFilter(node, options)) {
        result.push(node!);
        queue.push({ id: childId, depth: current.depth + 1 });
      }
    }
  }

  return result;
}

export function findShortestReasoningPath(
  graph: EngineeringReasoningGraph,
  sourceId: string,
  targetId: string,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphPath | null {
  const maxDepth = options?.maxDepth ?? DEFAULT_MAX_DEPTH;
  const queue: Array<{
    nodeId: string;
    nodes: ReasoningGraphNode[];
    edges: ReasoningGraphEdge[];
    depth: number;
  }> = [];

  const startNode = getNodeById(graph, sourceId);
  if (!startNode) return null;

  queue.push({
    nodeId: startNode.id,
    nodes: [startNode],
    edges: [],
    depth: 0,
  });

  const visited = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.depth >= maxDepth) continue;

    if (current.nodeId === targetId || getNodeById(graph, targetId)?.id === current.nodeId) {
      return {
        nodes: current.nodes,
        edges: current.edges,
        pathStrength: pathStrengthFromEdges(current.edges),
      };
    }

    const outgoing = getOutgoingEdges(graph, current.nodeId).filter((e) =>
      edgePassesFilter(e, options)
    );

    for (const edge of outgoing) {
      const nextId = edge.target;
      const key = `${current.nodeId}->${nextId}`;
      if (visited.has(key)) continue;
      visited.add(key);

      const nextNode = getNodeById(graph, nextId);
      if (!nextNode) continue;

      queue.push({
        nodeId: nextId,
        nodes: [...current.nodes, nextNode],
        edges: [...current.edges, edge],
        depth: current.depth + 1,
      });
    }
  }

  return null;
}

export function findAffectedKPIs(
  graph: EngineeringReasoningGraph,
  nodeId: string,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  const downstream = findDownstream(graph, nodeId, options);
  const start = getNodeById(graph, nodeId);
  const all = start ? [start, ...downstream] : downstream;
  return all.filter((n) => n.nodeType === "kpi");
}

export function findAffectedCapabilities(
  graph: EngineeringReasoningGraph,
  nodeId: string,
  options?: ReasoningGraphQueryOptions
): ReasoningGraphNode[] {
  const downstream = findDownstream(graph, nodeId, options);
  const upstream = findUpstream(graph, nodeId, options);
  const start = getNodeById(graph, nodeId);
  const all = start
    ? [start, ...downstream, ...upstream]
    : [...downstream, ...upstream];
  return all.filter((n) => n.nodeType === "capability");
}

export function collectAllPaths(
  graph: EngineeringReasoningGraph,
  startNodeId: string,
  direction: "upstream" | "downstream",
  options?: ReasoningGraphQueryOptions
): ReasoningGraphPath[] {
  const maxDepth = options?.maxDepth ?? DEFAULT_MAX_DEPTH;
  const paths: ReasoningGraphPath[] = [];

  function dfs(
    nodeId: string,
    visited: Set<string>,
    currentNodes: ReasoningGraphNode[],
    currentEdges: ReasoningGraphEdge[],
    depth: number
  ): void {
    if (depth >= maxDepth) return;

    const edges =
      direction === "upstream"
        ? getIncomingEdges(graph, nodeId)
        : getOutgoingEdges(graph, nodeId);

    const filtered = edges.filter((e) => edgePassesFilter(e, options));

    if (filtered.length === 0 && currentEdges.length > 0) {
      paths.push({
        nodes: [...currentNodes],
        edges: [...currentEdges],
        pathStrength: pathStrengthFromEdges(currentEdges),
      });
      return;
    }

    for (const edge of filtered) {
      const neighbor =
        direction === "upstream" ? edge.source : edge.target;
      if (visited.has(neighbor)) continue;

      const neighborNode = getNodeById(graph, neighbor);
      if (!neighborNode) continue;

      visited.add(neighbor);
      dfs(
        neighbor,
        visited,
        [...currentNodes, neighborNode],
        [...currentEdges, edge],
        depth + 1
      );
      visited.delete(neighbor);
    }
  }

  const startNode = getNodeById(graph, startNodeId);
  if (startNode) {
    dfs(startNodeId, new Set([startNodeId]), [startNode], [], 0);
  }

  return paths.sort((a, b) => b.pathStrength - a.pathStrength);
}
