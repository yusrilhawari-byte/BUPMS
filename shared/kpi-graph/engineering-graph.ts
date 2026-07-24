/**
 * Initial BUPMS engineering KPI dependency graph.
 * Metadata only — causal relationships between registered KPIs.
 */

import { createRelationship } from "./edge";
import { createGraph } from "./graph";
import {
  BUSINESS_RELATIONSHIP_CAPABILITIES,
  CORRELATION_RELATIONSHIP_CAPABILITIES,
  FULL_RELATIONSHIP_CAPABILITIES,
} from "./metadata";
import { buildGraphNodes } from "./mapping";
import type { EngineeringKPIGraph } from "./types";

const GRAPH_NODE_IDS = [
  "boiler-efficiency",
  "specific-gas",
  "combustion-efficiency",
  "excess-air",
  "burner-performance",
  "stack-loss",
  "feedwater-temperature",
  "condensate-return",
  "steam-pressure",
  "steam-production",
  "steam-quality",
  "fuel-cost-impact",
  "water-cost-impact",
  "production-capacity",
  "product-quality",
  "softener-health",
  "water-hardness",
  "boiler-conductivity",
  "blowdown-performance",
  "chemical-dosing-health",
  "cycles-of-concentration",
  "deaerator-water-quality",
  "corrosion-risk",
  "dissolved-oxygen",
] as const;

const GRAPH_NODES = buildGraphNodes([...GRAPH_NODE_IDS]);

const FULL = FULL_RELATIONSHIP_CAPABILITIES;
const CORR = CORRELATION_RELATIONSHIP_CAPABILITIES;
const BIZ = BUSINESS_RELATIONSHIP_CAPABILITIES;

export const ENGINEERING_GRAPH_EDGES = [
  createRelationship({
    id: "rel-boiler-efficiency-specific-gas",
    source: "boiler-efficiency",
    target: "specific-gas",
    relationshipType: "INFLUENCES",
    strength: "strong",
    confidence: 92,
    description:
      "Lower boiler efficiency increases specific gas consumption per tonne of steam.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-specific-gas-fuel-cost",
    source: "specific-gas",
    target: "fuel-cost-impact",
    relationshipType: "CAUSES",
    strength: "critical",
    confidence: 95,
    description:
      "Elevated specific gas consumption directly drives incremental fuel cost.",
    metadata: BIZ,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-combustion-efficiency-boiler-efficiency",
    source: "combustion-efficiency",
    target: "boiler-efficiency",
    relationshipType: "IMPROVES",
    strength: "strong",
    confidence: 90,
    description:
      "Higher combustion efficiency improves overall boiler thermal efficiency.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-feedwater-temperature-boiler-efficiency",
    source: "feedwater-temperature",
    target: "boiler-efficiency",
    relationshipType: "IMPROVES",
    strength: "strong",
    confidence: 88,
    description:
      "Higher feedwater temperature reduces fuel demand and improves boiler efficiency.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-steam-pressure-steam-production",
    source: "steam-pressure",
    target: "steam-production",
    relationshipType: "INFLUENCES",
    strength: "strong",
    confidence: 86,
    description:
      "Steam pressure stability and setpoint govern achievable steam production rate.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-steam-production-production-capacity",
    source: "steam-production",
    target: "production-capacity",
    relationshipType: "SUPPORTS",
    strength: "critical",
    confidence: 93,
    description:
      "Reliable steam production capacity enables plant production throughput.",
    metadata: BIZ,
    applicableEquipment: ["boiler", "plant"],
  }),
  createRelationship({
    id: "rel-steam-quality-product-quality",
    source: "steam-quality",
    target: "product-quality",
    relationshipType: "INFLUENCES",
    strength: "strong",
    confidence: 84,
    description:
      "Steam dryness and heat content influence downstream product quality.",
    metadata: BIZ,
    applicableEquipment: ["boiler", "plant"],
  }),
  createRelationship({
    id: "rel-condensate-return-water-cost",
    source: "condensate-return",
    target: "water-cost-impact",
    relationshipType: "IMPROVES",
    strength: "medium",
    confidence: 82,
    description:
      "Higher condensate return reduces makeup water demand and feedwater treatment cost.",
    metadata: BIZ,
    applicableEquipment: ["condensate-system", "boiler"],
  }),
  createRelationship({
    id: "rel-stack-loss-boiler-efficiency",
    source: "stack-loss",
    target: "boiler-efficiency",
    relationshipType: "DEGRADES",
    strength: "strong",
    confidence: 91,
    description:
      "Elevated stack heat loss directly degrades boiler thermal efficiency.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-excess-air-combustion-efficiency",
    source: "excess-air",
    target: "combustion-efficiency",
    relationshipType: "INFLUENCES",
    strength: "strong",
    confidence: 89,
    description:
      "Excess air above optimal band reduces combustion efficiency.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-burner-performance-combustion-efficiency",
    source: "burner-performance",
    target: "combustion-efficiency",
    relationshipType: "IMPROVES",
    strength: "strong",
    confidence: 87,
    description:
      "Burner tuning and turndown performance improve combustion efficiency.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-excess-air-stack-loss",
    source: "excess-air",
    target: "stack-loss",
    relationshipType: "CAUSES",
    strength: "medium",
    confidence: 85,
    description:
      "Excess combustion air increases flue gas mass flow and stack heat loss.",
    metadata: CORR,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-burner-performance-specific-gas",
    source: "burner-performance",
    target: "specific-gas",
    relationshipType: "INFLUENCES",
    strength: "medium",
    confidence: 80,
    description:
      "Poor burner performance elevates specific gas consumption.",
    metadata: CORR,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-softener-health-water-hardness",
    source: "softener-health",
    target: "water-hardness",
    relationshipType: "IMPROVES",
    strength: "strong",
    confidence: 90,
    description:
      "Softener health directly controls outlet water hardness and breakthrough risk.",
    metadata: FULL,
    applicableEquipment: ["softener", "boiler"],
  }),
  createRelationship({
    id: "rel-water-hardness-boiler-efficiency",
    source: "water-hardness",
    target: "boiler-efficiency",
    relationshipType: "INFLUENCES",
    strength: "strong",
    confidence: 88,
    description:
      "Elevated water hardness causes scale that degrades boiler thermal efficiency.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-boiler-conductivity-blowdown",
    source: "boiler-conductivity",
    target: "blowdown-performance",
    relationshipType: "DEPENDS_ON",
    strength: "strong",
    confidence: 87,
    description:
      "Boiler conductivity control depends on blowdown rate optimization.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-chemical-dosing-corrosion",
    source: "chemical-dosing-health",
    target: "corrosion-risk",
    relationshipType: "INFLUENCES",
    strength: "strong",
    confidence: 86,
    description:
      "Chemical dosing program balance directly influences corrosion risk.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
  createRelationship({
    id: "rel-cycles-water-cost",
    source: "cycles-of-concentration",
    target: "water-cost-impact",
    relationshipType: "IMPROVES",
    strength: "medium",
    confidence: 84,
    description:
      "Higher cycles of concentration reduce makeup water consumption and cost.",
    metadata: BIZ,
    applicableEquipment: ["boiler", "plant"],
  }),
  createRelationship({
    id: "rel-deaerator-dissolved-oxygen",
    source: "deaerator-water-quality",
    target: "dissolved-oxygen",
    relationshipType: "IMPROVES",
    strength: "strong",
    confidence: 91,
    description:
      "Deaerator effectiveness reduces dissolved oxygen in feedwater.",
    metadata: FULL,
    applicableEquipment: ["deaerator", "boiler"],
  }),
  createRelationship({
    id: "rel-dissolved-oxygen-corrosion",
    source: "dissolved-oxygen",
    target: "corrosion-risk",
    relationshipType: "CAUSES",
    strength: "critical",
    confidence: 93,
    description:
      "Elevated dissolved oxygen is a primary driver of boiler corrosion risk.",
    metadata: FULL,
    applicableEquipment: ["boiler"],
  }),
];

export const ENGINEERING_KPI_GRAPH: EngineeringKPIGraph = createGraph({
  id: "bupms-engineering-kpi-graph",
  title: "BUPMS Engineering KPI Dependency Graph",
  description:
    "Causal and correlational relationships between combustion, feedwater, steam, water treatment, and business outcome KPIs.",
  version: "1.1.0",
  nodes: GRAPH_NODES,
  edges: ENGINEERING_GRAPH_EDGES,
  applicableEquipment: ["boiler", "plant"],
});

export const ENGINEERING_GRAPH_NODE_COUNT = ENGINEERING_KPI_GRAPH.nodes.length;
export const ENGINEERING_GRAPH_EDGE_COUNT = ENGINEERING_KPI_GRAPH.edges.length;
