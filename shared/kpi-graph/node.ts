/**
 * Graph node builders and lookup helpers.
 */

import type { EngineeringKPI } from "../kpi/types";
import type { EngineeringKPIGraph, EngineeringKPINode } from "./types";

export function createGraphNodeFromKpi(
  kpi: EngineeringKPI,
  overrides?: Partial<Pick<EngineeringKPINode, "businessCritical">>
): EngineeringKPINode {
  return {
    id: kpi.id,
    kpiId: kpi.id,
    discipline: kpi.discipline,
    title: kpi.title,
    description: kpi.description,
    importance: kpi.engineeringImportance,
    businessCritical:
      overrides?.businessCritical ??
      (kpi.businessImportance === "critical" ||
        kpi.engineeringImportance === "critical"),
    category: kpi.category,
  };
}

export function createSupplementalGraphNode(
  node: EngineeringKPINode
): EngineeringKPINode {
  return { ...node };
}

export function getNodeById(
  graph: EngineeringKPIGraph,
  nodeId: string
): EngineeringKPINode | undefined {
  return graph.nodes.find((node) => node.id === nodeId || node.kpiId === nodeId);
}

export function getNodeByKpiId(
  graph: EngineeringKPIGraph,
  kpiId: string
): EngineeringKPINode | undefined {
  return graph.nodes.find((node) => node.kpiId === kpiId || node.id === kpiId);
}

export function getBusinessCriticalNodes(
  graph: EngineeringKPIGraph
): EngineeringKPINode[] {
  return graph.nodes.filter((node) => node.businessCritical);
}

export function getNodesByDiscipline(
  graph: EngineeringKPIGraph,
  discipline: EngineeringKPINode["discipline"]
): EngineeringKPINode[] {
  return graph.nodes.filter((node) => node.discipline === discipline);
}
