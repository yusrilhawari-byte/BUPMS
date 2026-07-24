/**
 * Map KPI registry entries to graph nodes.
 */

import { getKpiById } from "../kpi/registry";
import type { EngineeringKPI } from "../kpi/types";
import { createGraphNodeFromKpi, createSupplementalGraphNode } from "./node";
import type { EngineeringKPINode } from "./types";

/** Plant-level outcome KPIs not yet in the KPI registry — graph metadata only. */
export const SUPPLEMENTAL_GRAPH_NODES: EngineeringKPINode[] = [
  {
    id: "production-capacity",
    kpiId: "production-capacity",
    discipline: "plant",
    title: "Production Capacity",
    description:
      "Plant production throughput capacity enabled by reliable steam supply.",
    importance: "critical",
    businessCritical: true,
    category: "production",
  },
  {
    id: "product-quality",
    kpiId: "product-quality",
    discipline: "plant",
    title: "Product Quality",
    description:
      "End-product quality influenced by steam quality and process stability.",
    importance: "high",
    businessCritical: true,
    category: "production",
  },
  {
    id: "corrosion-risk",
    kpiId: "corrosion-risk",
    discipline: "water-treatment",
    title: "Corrosion Risk",
    description:
      "Boiler and steam system corrosion risk from water chemistry degradation.",
    importance: "critical",
    businessCritical: true,
    category: "safety",
  },
  {
    id: "dissolved-oxygen",
    kpiId: "dissolved-oxygen",
    discipline: "water-treatment",
    title: "Dissolved Oxygen",
    description: "Dissolved oxygen concentration in feedwater after deaeration.",
    importance: "high",
    businessCritical: false,
    category: "water",
  },
];

export function mapKpiToGraphNode(
  kpiId: string,
  overrides?: Partial<Pick<EngineeringKPINode, "businessCritical">>
): EngineeringKPINode | undefined {
  const kpi = getKpiById(kpiId);
  if (!kpi) return undefined;
  return createGraphNodeFromKpi(kpi, overrides);
}

export function mapKpisToGraphNodes(
  kpiIds: string[]
): EngineeringKPINode[] {
  return kpiIds
    .map((kpiId) => mapKpiToGraphNode(kpiId))
    .filter((node): node is EngineeringKPINode => node !== undefined);
}

export function mapKpiListToGraphNodes(
  kpis: EngineeringKPI[]
): EngineeringKPINode[] {
  return kpis.map((kpi) => createGraphNodeFromKpi(kpi));
}

export function getSupplementalGraphNode(
  nodeId: string
): EngineeringKPINode | undefined {
  const node = SUPPLEMENTAL_GRAPH_NODES.find(
    (entry) => entry.id === nodeId || entry.kpiId === nodeId
  );
  return node ? createSupplementalGraphNode(node) : undefined;
}

export function resolveGraphNode(
  nodeId: string,
  overrides?: Partial<Pick<EngineeringKPINode, "businessCritical">>
): EngineeringKPINode | undefined {
  return (
    mapKpiToGraphNode(nodeId, overrides) ??
    getSupplementalGraphNode(nodeId)
  );
}

export function buildGraphNodes(
  kpiIds: string[],
  includeSupplemental = true
): EngineeringKPINode[] {
  const registryNodes = mapKpisToGraphNodes(kpiIds);
  const supplemental = includeSupplemental
    ? SUPPLEMENTAL_GRAPH_NODES.filter((node) => kpiIds.includes(node.kpiId))
    : [];
  return [...registryNodes, ...supplemental.map(createSupplementalGraphNode)];
}
