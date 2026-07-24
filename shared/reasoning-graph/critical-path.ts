/**
 * Critical path and business impact path calculation.
 */

import {
  REASONING_GRAPH_REGISTRY_CHAINS,
  getRegistryEdgesByChain,
} from "./registry";
import { getNodeById, getNodesByType } from "./node";
import { pathStrengthFromEdges } from "./relationship";
import { collectAllPaths } from "./path-finder";
import type {
  CriticalPath,
  EngineeringReasoningGraph,
  ReasoningChain,
  ReasoningGraphNode,
} from "./types";

function buildChainFromRegistry(
  graph: EngineeringReasoningGraph,
  chainId: string,
  active: boolean
): ReasoningChain | null {
  const registryChain = REASONING_GRAPH_REGISTRY_CHAINS.find(
    (c) => c.id === chainId
  );
  if (!registryChain) return null;

  const edges = getRegistryEdgesByChain(chainId);
  const edgeIds = edges.map((e) => e.id);

  return {
    id: chainId,
    title: registryChain.title,
    description: registryChain.description,
    nodeIds: registryChain.nodeIds,
    edgeIds,
    pathStrength: pathStrengthFromEdges(
      graph.edges.filter((e) => edgeIds.includes(e.id))
    ),
    active,
  };
}

export function buildReasoningChains(
  graph: EngineeringReasoningGraph,
  activeChainIds: string[]
): ReasoningChain[] {
  return REASONING_GRAPH_REGISTRY_CHAINS.map((chain) =>
    buildChainFromRegistry(
      graph,
      chain.id,
      activeChainIds.includes(chain.id)
    )
  ).filter((c): c is ReasoningChain => c !== null);
}

export function findCriticalPath(
  graph: EngineeringReasoningGraph
): CriticalPath[] {
  const businessNodes = getNodesByType(graph, "business-impact");
  const activeKpiNodes = graph.nodes.filter(
    (n) => n.nodeType === "kpi" && n.active
  );
  const startNodes =
    activeKpiNodes.length > 0
      ? activeKpiNodes
      : graph.nodes.filter((n) => n.nodeType === "kpi").slice(0, 2);

  const paths: CriticalPath[] = [];

  for (const start of startNodes) {
    for (const business of businessNodes) {
      const allPaths = collectAllPaths(graph, start.id, "downstream");
      const matching = allPaths.filter((p) =>
        p.nodes.some((n) => n.id === business.id)
      );

      for (const path of matching.slice(0, 2)) {
        paths.push({
          id: `critical-${start.id}-${business.id}-${paths.length}`,
          title: `${start.label} → ${business.label}`,
          nodes: path.nodes,
          edges: path.edges,
          pathStrength: path.pathStrength,
          businessImpactNodeId: business.id,
        });
      }
    }
  }

  return paths
    .sort((a, b) => b.pathStrength - a.pathStrength)
    .slice(0, 5);
}

export function findBusinessImpactPath(
  graph: EngineeringReasoningGraph
): CriticalPath[] {
  const businessNodes = getNodesByType(graph, "business-impact");
  const paths: CriticalPath[] = [];

  for (const business of businessNodes) {
    const upstream = collectAllPaths(graph, business.id, "upstream");
    for (const path of upstream.slice(0, 1)) {
      paths.push({
        id: `biz-${business.id}-${paths.length}`,
        title: `Business Impact: ${business.label}`,
        nodes: [...path.nodes].reverse(),
        edges: [...path.edges].reverse(),
        pathStrength: path.pathStrength,
        businessImpactNodeId: business.id,
      });
    }
  }

  return paths.sort((a, b) => b.pathStrength - a.pathStrength);
}

export function findRecommendationPath(
  graph: EngineeringReasoningGraph
): ReasoningChain[] {
  const recNodes = getNodesByType(graph, "recommendation").filter(
    (n) => n.active
  );
  const findingNodes = getNodesByType(graph, "finding").filter((n) => n.active);

  return recNodes.map((rec, index) => {
    const linkedFinding = findingNodes[index];
    const nodeIds = linkedFinding
      ? [linkedFinding.id, rec.id]
      : [rec.id];
    const edgeIds = graph.edges
      .filter(
        (e) =>
          nodeIds.includes(e.source) &&
          (nodeIds.includes(e.target) || e.target === rec.id)
      )
      .map((e) => e.id);

    return {
      id: `rec-path-${rec.id}`,
      title: `Recommendation: ${rec.label}`,
      description: rec.description,
      nodeIds,
      edgeIds,
      pathStrength: pathStrengthFromEdges(
        graph.edges.filter((e) => edgeIds.includes(e.id))
      ),
      active: true,
    };
  });
}

export function extractAffectedDisciplines(
  graph: EngineeringReasoningGraph
): string[] {
  const disciplines = new Set<string>();
  for (const node of graph.nodes.filter((n) => n.active)) {
    if (node.disciplineId) disciplines.add(node.disciplineId);
  }
  return [...disciplines];
}

export function extractAffectedKPIs(
  graph: EngineeringReasoningGraph
): string[] {
  return graph.nodes
    .filter((n) => n.nodeType === "kpi" && (n.active || n.sourceRef))
    .map((n) => n.sourceRef ?? n.id)
    .filter((id, i, a) => a.indexOf(id) === i);
}

export function extractAffectedAssets(
  graph: EngineeringReasoningGraph
): string[] {
  return graph.nodes
    .filter((n) => n.nodeType === "asset")
    .map((n) => n.sourceRef ?? n.label);
}

export function computeGraphConfidence(
  graph: EngineeringReasoningGraph,
  activeChainIds: string[]
): number {
  const activeEdges = graph.edges.filter((e) =>
    activeChainIds.includes(e.chainId ?? "")
  );
  if (activeEdges.length === 0) {
    const activeNodes = graph.nodes.filter((n) => n.active);
    return activeNodes.length > 0
      ? Math.min(100, Math.round(activeNodes.length * 5))
      : 50;
  }
  return Math.round(
    activeEdges.reduce((s, e) => s + e.confidence, 0) / activeEdges.length
  );
}
