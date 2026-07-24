/**
 * KPI dependency graph query API.
 * Traversal only — no KPI value calculations.
 */

import {
  getIncomingEdges,
  getOutgoingEdges,
  resolveEdgeNeighbor,
} from "./edge";
import { getNodeByKpiId } from "./node";
import {
  DOWNSTREAM_RELATIONSHIP_TYPES,
  meetsMinimumStrength,
  RELATIONSHIP_STRENGTH_WEIGHT,
  UPSTREAM_RELATIONSHIP_TYPES,
} from "./relationship";
import { getDefaultGraph } from "./registry";
import type {
  AffectedKpisResult,
  BusinessCriticalPathResult,
  DependencyQueryResult,
  EngineeringKPIGraph,
  EngineeringKPINode,
  EngineeringRelationship,
  GraphPath,
  GraphQueryOptions,
  RelationshipType,
  RootCandidateResult,
} from "./types";

const DEFAULT_MAX_DEPTH = 10;

function resolveGraph(graph?: EngineeringKPIGraph): EngineeringKPIGraph {
  return graph ?? getDefaultGraph();
}

function resolveNodeId(
  graph: EngineeringKPIGraph,
  kpiId: string
): string | undefined {
  const node = getNodeByKpiId(graph, kpiId);
  return node?.id;
}

function edgePassesFilter(
  edge: EngineeringRelationship,
  options?: GraphQueryOptions
): boolean {
  if (options?.relationshipTypes?.length) {
    if (!options.relationshipTypes.includes(edge.relationshipType)) return false;
  }
  if (options?.minConfidence !== undefined && edge.confidence < options.minConfidence) {
    return false;
  }
  if (
    options?.minStrength !== undefined &&
    !meetsMinimumStrength(edge.strength, options.minStrength)
  ) {
    return false;
  }
  return true;
}

function pathStrength(edges: EngineeringRelationship[]): number {
  return edges.reduce(
    (sum, edge) => sum + RELATIONSHIP_STRENGTH_WEIGHT[edge.strength],
    0
  );
}

function traverseUpstream(
  graph: EngineeringKPIGraph,
  startNodeId: string,
  options?: GraphQueryOptions
): { edges: EngineeringRelationship[]; nodeIds: Set<string> } {
  const maxDepth = options?.maxDepth ?? DEFAULT_MAX_DEPTH;
  const visited = new Set<string>();
  const collectedEdges: EngineeringRelationship[] = [];
  const queue: Array<{ nodeId: string; depth: number }> = [
    { nodeId: startNodeId, depth: 0 },
  ];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.depth >= maxDepth) continue;
    if (visited.has(current.nodeId)) continue;
    visited.add(current.nodeId);

    const incoming = getIncomingEdges(graph, current.nodeId).filter((edge) => {
      if (!edgePassesFilter(edge, options)) return false;
      if (options?.relationshipTypes?.length) {
        return options.relationshipTypes.includes(edge.relationshipType);
      }
      return UPSTREAM_RELATIONSHIP_TYPES.includes(edge.relationshipType) ||
        edge.relationshipType === "DEPENDS_ON" ||
        edge.relationshipType === "CORRELATES_WITH" ||
        edge.relationshipType === "IMPROVES" ||
        edge.relationshipType === "SUPPORTS";
    });

    for (const edge of incoming) {
      const parentId =
        edge.target === current.nodeId
          ? edge.source
          : edge.direction === "bidirectional"
            ? edge.source
            : undefined;
      if (!parentId || parentId === current.nodeId) continue;
      collectedEdges.push(edge);
      if (!visited.has(parentId)) {
        queue.push({ nodeId: parentId, depth: current.depth + 1 });
      }
    }
  }

  const nodeIds = new Set<string>();
  for (const edge of collectedEdges) {
    nodeIds.add(edge.source);
    nodeIds.add(edge.target);
  }
  nodeIds.delete(startNodeId);

  return { edges: collectedEdges, nodeIds };
}

function traverseDownstream(
  graph: EngineeringKPIGraph,
  startNodeId: string,
  options?: GraphQueryOptions
): { edges: EngineeringRelationship[]; nodeIds: Set<string> } {
  const maxDepth = options?.maxDepth ?? DEFAULT_MAX_DEPTH;
  const visited = new Set<string>();
  const collectedEdges: EngineeringRelationship[] = [];
  const queue: Array<{ nodeId: string; depth: number }> = [
    { nodeId: startNodeId, depth: 0 },
  ];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.depth >= maxDepth) continue;
    if (visited.has(current.nodeId)) continue;
    visited.add(current.nodeId);

    const outgoing = getOutgoingEdges(graph, current.nodeId).filter((edge) => {
      if (!edgePassesFilter(edge, options)) return false;
      if (options?.relationshipTypes?.length) {
        return options.relationshipTypes.includes(edge.relationshipType);
      }
      return DOWNSTREAM_RELATIONSHIP_TYPES.includes(edge.relationshipType) ||
        edge.relationshipType === "CORRELATES_WITH" ||
        edge.relationshipType === "DEGRADES" ||
        edge.relationshipType === "LIMITS";
    });

    for (const edge of outgoing) {
      const childId = resolveEdgeNeighbor(edge, current.nodeId);
      if (!childId || childId === current.nodeId) continue;
      collectedEdges.push(edge);
      if (!visited.has(childId)) {
        queue.push({ nodeId: childId, depth: current.depth + 1 });
      }
    }
  }

  const nodeIds = new Set<string>();
  for (const edge of collectedEdges) {
    nodeIds.add(edge.source);
    nodeIds.add(edge.target);
  }
  nodeIds.delete(startNodeId);

  return { edges: collectedEdges, nodeIds };
}

function collectPaths(
  graph: EngineeringKPIGraph,
  startNodeId: string,
  direction: "upstream" | "downstream",
  options?: GraphQueryOptions
): GraphPath[] {
  const maxDepth = options?.maxDepth ?? DEFAULT_MAX_DEPTH;
  const paths: GraphPath[] = [];

  function dfs(
    nodeId: string,
    visited: Set<string>,
    currentNodes: EngineeringKPINode[],
    currentEdges: EngineeringRelationship[],
    depth: number
  ): void {
    if (depth >= maxDepth) return;

    const edges =
      direction === "upstream"
        ? getIncomingEdges(graph, nodeId)
        : getOutgoingEdges(graph, nodeId);

    const filtered = edges.filter((edge) => {
      if (!edgePassesFilter(edge, options)) return false;
      if (options?.relationshipTypes?.length) {
        return options.relationshipTypes.includes(edge.relationshipType);
      }
      return direction === "upstream"
        ? UPSTREAM_RELATIONSHIP_TYPES.includes(edge.relationshipType) ||
            ["DEPENDS_ON", "CORRELATES_WITH", "IMPROVES", "SUPPORTS"].includes(
              edge.relationshipType
            )
        : DOWNSTREAM_RELATIONSHIP_TYPES.includes(edge.relationshipType) ||
            ["CORRELATES_WITH", "DEGRADES", "LIMITS"].includes(
              edge.relationshipType
            );
    });

    if (filtered.length === 0 && currentEdges.length > 0) {
      paths.push({
        nodes: [...currentNodes],
        edges: [...currentEdges],
        pathStrength: pathStrength(currentEdges),
      });
      return;
    }

    for (const edge of filtered) {
      const neighbor =
        direction === "upstream"
          ? edge.target === nodeId
            ? edge.source
            : edge.direction === "bidirectional"
              ? edge.source
              : undefined
          : resolveEdgeNeighbor(edge, nodeId);

      if (!neighbor || visited.has(neighbor)) continue;

      const neighborNode = getNodeByKpiId(graph, neighbor);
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

  const startNode = getNodeByKpiId(graph, startNodeId);
  if (startNode) {
    dfs(startNodeId, new Set([startNodeId]), [startNode], [], 0);
  }

  return paths.sort((a, b) => b.pathStrength - a.pathStrength);
}

/** KPIs that directly or transitively influence the given KPI (upstream). */
export function getUpstreamKPIs(
  kpiId: string,
  graph?: EngineeringKPIGraph,
  options?: GraphQueryOptions
): EngineeringKPINode[] {
  const g = resolveGraph(graph);
  const nodeId = resolveNodeId(g, kpiId);
  if (!nodeId) return [];

  const { nodeIds } = traverseUpstream(g, nodeId, options);
  return [...nodeIds]
    .map((id) => getNodeByKpiId(g, id))
    .filter((node): node is EngineeringKPINode => node !== undefined);
}

/** KPIs directly or transitively affected by the given KPI (downstream). */
export function getDownstreamKPIs(
  kpiId: string,
  graph?: EngineeringKPIGraph,
  options?: GraphQueryOptions
): EngineeringKPINode[] {
  const g = resolveGraph(graph);
  const nodeId = resolveNodeId(g, kpiId);
  if (!nodeId) return [];

  const { nodeIds } = traverseDownstream(g, nodeId, options);
  return [...nodeIds]
    .map((id) => getNodeByKpiId(g, id))
    .filter((node): node is EngineeringKPINode => node !== undefined);
}

/** DEPENDS_ON relationships for a KPI — prerequisites and dependencies. */
export function findDependencies(
  kpiId: string,
  graph?: EngineeringKPIGraph,
  options?: GraphQueryOptions
): DependencyQueryResult {
  const g = resolveGraph(graph);
  const node = getNodeByKpiId(g, kpiId);
  const nodeId = node?.id;
  const depOptions: GraphQueryOptions = {
    ...options,
    relationshipTypes: ["DEPENDS_ON"],
  };

  if (!nodeId) {
    return { kpiId, node: undefined, direct: [], transitive: [], relatedNodes: [] };
  }

  const direct = getIncomingEdges(g, nodeId).filter((edge) =>
    edgePassesFilter(edge, depOptions)
  );
  const { edges: transitive } = traverseUpstream(g, nodeId, depOptions);
  const relatedIds = new Set<string>();
  for (const edge of [...direct, ...transitive]) {
    relatedIds.add(edge.source);
    relatedIds.add(edge.target);
  }
  relatedIds.delete(nodeId);

  return {
    kpiId,
    node,
    direct,
    transitive,
    relatedNodes: [...relatedIds]
      .map((id) => getNodeByKpiId(g, id))
      .filter((n): n is EngineeringKPINode => n !== undefined),
  };
}

/** All KPIs affected when the given KPI degrades — includes paths. */
export function findAffectedKPIs(
  kpiId: string,
  graph?: EngineeringKPIGraph,
  options?: GraphQueryOptions
): AffectedKpisResult {
  const g = resolveGraph(graph);
  const node = getNodeByKpiId(g, kpiId);
  const nodeId = node?.id;

  if (!nodeId) {
    return {
      kpiId,
      node: undefined,
      direct: [],
      transitive: [],
      paths: [],
    };
  }

  const directEdges = getOutgoingEdges(g, nodeId).filter((edge) =>
    edgePassesFilter(edge, options)
  );
  const direct = directEdges
    .map((edge) => getNodeByKpiId(g, resolveEdgeNeighbor(edge, nodeId) ?? ""))
    .filter((n): n is EngineeringKPINode => n !== undefined);

  const transitive = getDownstreamKPIs(kpiId, g, options);
  const paths = collectPaths(g, nodeId, "downstream", options);

  return { kpiId, node, direct, transitive, paths };
}

/** Upstream root candidates — nodes with no further upstream causal parents. */
export function findRootCandidates(
  kpiId: string,
  graph?: EngineeringKPIGraph,
  options?: GraphQueryOptions
): RootCandidateResult {
  const g = resolveGraph(graph);
  const nodeId = resolveNodeId(g, kpiId);
  if (!nodeId) {
    return { kpiId, candidates: [], paths: [] };
  }

  const upstream = getUpstreamKPIs(kpiId, g, options);
  const upstreamIds = new Set(upstream.map((n) => n.id));

  const candidates = upstream.filter((candidate) => {
    const parents = getUpstreamKPIs(candidate.kpiId, g, options);
    return !parents.some((parent) => upstreamIds.has(parent.id) && parent.id !== candidate.id);
  });

  const paths = collectPaths(g, nodeId, "upstream", options);

  return { kpiId, candidates, paths };
}

/** Paths from a KPI to business-critical downstream outcomes. */
export function findBusinessCriticalPath(
  kpiId: string,
  graph?: EngineeringKPIGraph,
  options?: GraphQueryOptions
): BusinessCriticalPathResult {
  const g = resolveGraph(graph);
  const targetNode = getNodeByKpiId(g, kpiId);
  const nodeId = targetNode?.id;

  if (!nodeId) {
    return {
      kpiId,
      targetNode: undefined,
      paths: [],
      businessCriticalNodes: [],
    };
  }

  const allPaths = collectPaths(g, nodeId, "downstream", options);
  const businessCriticalNodes = g.nodes.filter((node) => node.businessCritical);

  const criticalIds = new Set(businessCriticalNodes.map((n) => n.id));
  const paths = allPaths.filter((path) =>
    path.nodes.some((node) => criticalIds.has(node.id))
  );

  return {
    kpiId,
    targetNode,
    paths,
    businessCriticalNodes,
  };
}

/** Direct edges for a KPI — convenience helper for consumers. */
export function getDirectRelationships(
  kpiId: string,
  graph?: EngineeringKPIGraph,
  direction: "incoming" | "outgoing" | "both" = "both",
  relationshipTypes?: RelationshipType[]
): EngineeringRelationship[] {
  const g = resolveGraph(graph);
  const nodeId = resolveNodeId(g, kpiId);
  if (!nodeId) return [];

  const options: GraphQueryOptions = { relationshipTypes };
  const incoming =
    direction === "outgoing"
      ? []
      : getIncomingEdges(g, nodeId).filter((e) => edgePassesFilter(e, options));
  const outgoing =
    direction === "incoming"
      ? []
      : getOutgoingEdges(g, nodeId).filter((e) => edgePassesFilter(e, options));

  return [...incoming, ...outgoing];
}
