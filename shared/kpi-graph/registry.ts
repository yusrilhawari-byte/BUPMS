/**
 * KPI dependency graph registry — centralized lookup.
 */

import { ENGINEERING_KPI_GRAPH } from "./engineering-graph";
import type { EngineeringKPIGraph } from "./types";

export const KPI_GRAPH_REGISTRY: EngineeringKPIGraph[] = [
  ENGINEERING_KPI_GRAPH,
];

export const DEFAULT_KPI_GRAPH_ID = ENGINEERING_KPI_GRAPH.id;

export function getGraphById(id: string): EngineeringKPIGraph | undefined {
  return KPI_GRAPH_REGISTRY.find((graph) => graph.id === id);
}

export function getDefaultGraph(): EngineeringKPIGraph {
  return ENGINEERING_KPI_GRAPH;
}

export function getAllGraphIds(): string[] {
  return KPI_GRAPH_REGISTRY.map((graph) => graph.id);
}

export function hasGraph(id: string): boolean {
  return getGraphById(id) !== undefined;
}
