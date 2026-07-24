/**
 * Engineering Reasoning Graph registry.
 * Single source of truth for causal knowledge — no hardcoded paths in engine.
 */

import type {
  ReasoningRegistryChain,
  ReasoningRegistryEdge,
  ReasoningRegistryNode,
} from "./types";

export const REASONING_GRAPH_REGISTRY_NODES: ReasoningRegistryNode[] = [
  // Chain 1: Hardness → Business Loss
  {
    id: "kpi-water-hardness",
    nodeType: "kpi",
    label: "Water Hardness",
    description: "Outlet water hardness — scale formation precursor.",
    sourceRef: "water-hardness",
    disciplineId: "water-treatment",
  },
  {
    id: "finding-tube-scaling",
    nodeType: "finding",
    label: "Tube Scaling",
    description: "Waterside scale formation on heat transfer surfaces.",
    disciplineId: "water-treatment",
  },
  {
    id: "finding-heat-transfer-loss",
    nodeType: "finding",
    label: "Heat Transfer Loss",
    description: "Reduced heat transfer efficiency due to fouling or scaling.",
    disciplineId: "combustion",
  },
  {
    id: "kpi-boiler-efficiency",
    nodeType: "kpi",
    label: "Boiler Efficiency",
    description: "Overall boiler thermal efficiency.",
    sourceRef: "boiler-efficiency",
    disciplineId: "combustion",
  },
  {
    id: "kpi-specific-gas",
    nodeType: "kpi",
    label: "Specific Gas",
    description: "Fuel gas consumption per unit steam output.",
    sourceRef: "specific-gas",
    disciplineId: "combustion",
  },
  {
    id: "business-fuel-cost",
    nodeType: "business-impact",
    label: "Fuel Cost",
    description: "Incremental fuel expenditure from efficiency loss.",
  },
  {
    id: "business-loss",
    nodeType: "business-impact",
    label: "Business Loss",
    description: "Aggregate operational cost impact.",
  },
  // Chain 2: Condensate → Production Cost
  {
    id: "kpi-condensate-return",
    nodeType: "kpi",
    label: "Condensate Return",
    description: "Condensate recovery rate as percentage of steam generated.",
    sourceRef: "condensate-return",
    disciplineId: "feedwater",
  },
  {
    id: "kpi-feedwater-temperature",
    nodeType: "kpi",
    label: "Feedwater Temperature",
    description: "Feedwater temperature entering economizer/boiler.",
    sourceRef: "feedwater-temperature",
    disciplineId: "feedwater",
  },
  {
    id: "finding-economizer-recovery-loss",
    nodeType: "finding",
    label: "Economizer Recovery Loss",
    description: "Lost heat recovery opportunity in economizer circuit.",
    disciplineId: "feedwater",
  },
  {
    id: "kpi-fuel-increase",
    nodeType: "kpi",
    label: "Fuel Increase",
    description: "Elevated fuel consumption from reduced heat recovery.",
    sourceRef: "specific-gas",
    disciplineId: "combustion",
  },
  {
    id: "finding-co2-increase",
    nodeType: "finding",
    label: "CO₂ Increase",
    description: "Elevated CO₂ emissions from excess fuel combustion.",
    disciplineId: "combustion",
  },
  {
    id: "business-production-cost",
    nodeType: "business-impact",
    label: "Production Cost",
    description: "Total production cost impact from energy and emissions.",
  },
  // Supporting nodes
  {
    id: "capability-water-hardness",
    nodeType: "capability",
    label: "Water Hardness Capability",
    description: "Water treatment hardness monitoring capability.",
    sourceRef: "water-hardness",
    disciplineId: "water-treatment",
  },
  {
    id: "capability-condensate-return",
    nodeType: "capability",
    label: "Condensate Return Capability",
    description: "Feedwater condensate recovery monitoring.",
    sourceRef: "condensate-return",
    disciplineId: "feedwater",
  },
  {
    id: "discipline-combustion",
    nodeType: "discipline",
    label: "Combustion Intelligence",
    description: "Combustion engineering discipline.",
    disciplineId: "combustion",
  },
  {
    id: "discipline-feedwater",
    nodeType: "discipline",
    label: "Feedwater Intelligence",
    description: "Feedwater engineering discipline.",
    disciplineId: "feedwater",
  },
  {
    id: "discipline-water-treatment",
    nodeType: "discipline",
    label: "Water Treatment Intelligence",
    description: "Water treatment engineering discipline.",
    disciplineId: "water-treatment",
  },
  {
    id: "discipline-steam",
    nodeType: "discipline",
    label: "Steam Intelligence",
    description: "Steam engineering discipline.",
    disciplineId: "steam",
  },
  {
    id: "asset-boiler",
    nodeType: "asset",
    label: "Boiler",
    description: "Primary steam generation asset.",
    sourceRef: "boiler",
  },
];

export const REASONING_GRAPH_REGISTRY_EDGES: ReasoningRegistryEdge[] = [
  // Chain 1: Hardness → Business Loss
  {
    id: "edge-hardness-scaling",
    source: "kpi-water-hardness",
    target: "finding-tube-scaling",
    edgeType: "causes",
    strength: "strong",
    confidence: 90,
    description: "Elevated water hardness causes tube scaling.",
    chainId: "chain-hardness-business-loss",
  },
  {
    id: "edge-scaling-heat-transfer",
    source: "finding-tube-scaling",
    target: "finding-heat-transfer-loss",
    edgeType: "causes",
    strength: "critical",
    confidence: 92,
    description: "Tube scaling causes heat transfer loss.",
    chainId: "chain-hardness-business-loss",
  },
  {
    id: "edge-heat-transfer-efficiency",
    source: "finding-heat-transfer-loss",
    target: "kpi-boiler-efficiency",
    edgeType: "degrades",
    strength: "strong",
    confidence: 91,
    description: "Heat transfer loss degrades boiler efficiency.",
    chainId: "chain-hardness-business-loss",
  },
  {
    id: "edge-efficiency-specific-gas",
    source: "kpi-boiler-efficiency",
    target: "kpi-specific-gas",
    edgeType: "influences",
    strength: "strong",
    confidence: 92,
    description: "Lower boiler efficiency increases specific gas consumption.",
    chainId: "chain-hardness-business-loss",
  },
  {
    id: "edge-specific-gas-fuel-cost",
    source: "kpi-specific-gas",
    target: "business-fuel-cost",
    edgeType: "causes",
    strength: "critical",
    confidence: 95,
    description: "Elevated specific gas causes fuel cost increase.",
    chainId: "chain-hardness-business-loss",
  },
  {
    id: "edge-fuel-cost-business-loss",
    source: "business-fuel-cost",
    target: "business-loss",
    edgeType: "produces",
    strength: "critical",
    confidence: 93,
    description: "Fuel cost contributes to aggregate business loss.",
    chainId: "chain-hardness-business-loss",
  },
  // Chain 2: Condensate → Production Cost
  {
    id: "edge-condensate-feedwater-temp",
    source: "kpi-condensate-return",
    target: "kpi-feedwater-temperature",
    edgeType: "influences",
    strength: "strong",
    confidence: 88,
    description: "Low condensate return reduces feedwater temperature.",
    chainId: "chain-condensate-production-cost",
  },
  {
    id: "edge-feedwater-temp-economizer",
    source: "kpi-feedwater-temperature",
    target: "finding-economizer-recovery-loss",
    edgeType: "causes",
    strength: "strong",
    confidence: 87,
    description: "Low feedwater temperature causes economizer recovery loss.",
    chainId: "chain-condensate-production-cost",
  },
  {
    id: "edge-economizer-fuel",
    source: "finding-economizer-recovery-loss",
    target: "kpi-fuel-increase",
    edgeType: "causes",
    strength: "strong",
    confidence: 89,
    description: "Economizer recovery loss causes fuel increase.",
    chainId: "chain-condensate-production-cost",
  },
  {
    id: "edge-fuel-co2",
    source: "kpi-fuel-increase",
    target: "finding-co2-increase",
    edgeType: "produces",
    strength: "medium",
    confidence: 85,
    description: "Fuel increase produces elevated CO₂ emissions.",
    chainId: "chain-condensate-production-cost",
  },
  {
    id: "edge-co2-production-cost",
    source: "finding-co2-increase",
    target: "business-production-cost",
    edgeType: "causes",
    strength: "strong",
    confidence: 86,
    description: "CO₂ increase contributes to production cost impact.",
    chainId: "chain-condensate-production-cost",
  },
  {
    id: "edge-condensate-production-cost",
    source: "kpi-condensate-return",
    target: "business-production-cost",
    edgeType: "influences",
    strength: "medium",
    confidence: 80,
    description: "Low condensate return influences production cost.",
    chainId: "chain-condensate-production-cost",
  },
  // Cross-links
  {
    id: "edge-cap-hardness-kpi",
    source: "capability-water-hardness",
    target: "kpi-water-hardness",
    edgeType: "supports",
    strength: "strong",
    confidence: 90,
    description: "Water hardness capability supports hardness KPI.",
  },
  {
    id: "edge-cap-condensate-kpi",
    source: "capability-condensate-return",
    target: "kpi-condensate-return",
    edgeType: "supports",
    strength: "strong",
    confidence: 90,
    description: "Condensate return capability supports condensate KPI.",
  },
  {
    id: "edge-disc-wt-hardness",
    source: "discipline-water-treatment",
    target: "capability-water-hardness",
    edgeType: "produces",
    strength: "medium",
    confidence: 85,
    description: "Water treatment discipline produces hardness capability.",
  },
  {
    id: "edge-disc-fw-condensate",
    source: "discipline-feedwater",
    target: "capability-condensate-return",
    edgeType: "produces",
    strength: "medium",
    confidence: 85,
    description: "Feedwater discipline produces condensate capability.",
  },
  {
    id: "edge-asset-boiler-efficiency",
    source: "asset-boiler",
    target: "kpi-boiler-efficiency",
    edgeType: "produces",
    strength: "critical",
    confidence: 95,
    description: "Boiler asset produces efficiency KPI.",
  },
];

export const REASONING_GRAPH_REGISTRY_CHAINS: ReasoningRegistryChain[] = [
  {
    id: "chain-hardness-business-loss",
    title: "Hardness → Tube Scaling → Business Loss",
    description:
      "Complete causality from water hardness through scaling to business loss.",
    nodeIds: [
      "kpi-water-hardness",
      "finding-tube-scaling",
      "finding-heat-transfer-loss",
      "kpi-boiler-efficiency",
      "kpi-specific-gas",
      "business-fuel-cost",
      "business-loss",
    ],
  },
  {
    id: "chain-condensate-production-cost",
    title: "Condensate Return → Production Cost",
    description:
      "Causality from low condensate return through economizer loss to production cost.",
    nodeIds: [
      "kpi-condensate-return",
      "kpi-feedwater-temperature",
      "finding-economizer-recovery-loss",
      "kpi-fuel-increase",
      "finding-co2-increase",
      "business-production-cost",
    ],
  },
];

export function getRegistryNodeById(
  id: string
): ReasoningRegistryNode | undefined {
  return REASONING_GRAPH_REGISTRY_NODES.find((n) => n.id === id);
}

export function getRegistryEdgesByChain(
  chainId: string
): ReasoningRegistryEdge[] {
  return REASONING_GRAPH_REGISTRY_EDGES.filter((e) => e.chainId === chainId);
}

export function getRegistryChainById(
  id: string
): ReasoningRegistryChain | undefined {
  return REASONING_GRAPH_REGISTRY_CHAINS.find((c) => c.id === id);
}
