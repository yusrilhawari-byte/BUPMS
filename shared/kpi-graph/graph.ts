/**
 * KPI dependency graph structure and validation helpers.
 */

import type { EngineeringKPIGraph } from "./types";

export function createGraph(
  definition: EngineeringKPIGraph
): EngineeringKPIGraph {
  return {
    ...definition,
    nodes: [...definition.nodes],
    edges: [...definition.edges],
  };
}

export function validateGraph(graph: EngineeringKPIGraph): string[] {
  const issues: string[] = [];
  const nodeIds = new Set(graph.nodes.map((node) => node.id));
  const kpiIds = new Set(graph.nodes.map((node) => node.kpiId));

  for (const node of graph.nodes) {
    if (!node.id) issues.push(`Node missing id for kpiId "${node.kpiId}"`);
    if (!kpiIds.has(node.kpiId)) {
      issues.push(`Node "${node.id}" references missing kpiId "${node.kpiId}"`);
    }
  }

  for (const edge of graph.edges) {
    if (!nodeIds.has(edge.source) && !graph.nodes.some((n) => n.kpiId === edge.source)) {
      issues.push(`Edge "${edge.id}" source "${edge.source}" not found in graph`);
    }
    if (!nodeIds.has(edge.target) && !graph.nodes.some((n) => n.kpiId === edge.target)) {
      issues.push(`Edge "${edge.id}" target "${edge.target}" not found in graph`);
    }
    if (edge.confidence < 0 || edge.confidence > 100) {
      issues.push(`Edge "${edge.id}" confidence ${edge.confidence} out of range 0–100`);
    }
  }

  return issues;
}

export function getGraphStats(graph: EngineeringKPIGraph): {
  nodeCount: number;
  edgeCount: number;
  businessCriticalCount: number;
  disciplines: string[];
} {
  const disciplines = [...new Set(graph.nodes.map((node) => node.discipline))];
  return {
    nodeCount: graph.nodes.length,
    edgeCount: graph.edges.length,
    businessCriticalCount: graph.nodes.filter((node) => node.businessCritical).length,
    disciplines,
  };
}
