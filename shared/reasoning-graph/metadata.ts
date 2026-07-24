/**
 * Engineering Reasoning Graph platform metadata.
 */

export type ReasoningGraphCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  simulationReady: boolean;
  optimizationReady: boolean;
  predictiveMaintenanceReady: boolean;
  reportReady: boolean;
  multiPlantReady: boolean;
};

export const REASONING_GRAPH_CAPABILITIES: ReasoningGraphCapabilityMetadata = {
  historianReady: true,
  digitalTwinReady: true,
  aiReady: true,
  plannerReady: true,
  simulationReady: true,
  optimizationReady: true,
  predictiveMaintenanceReady: true,
  reportReady: true,
  multiPlantReady: true,
};

export const REASONING_GRAPH_MODULE_METADATA = {
  id: "reasoning-graph",
  title: "Engineering Reasoning Graph",
  description:
    "Permanent engineering knowledge graph describing complete causality across KPIs, capabilities, findings, and business impact.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Reliability Engineering",
  engineeringReference:
    "Engineering Knowledge Graph · Causal Reasoning Framework",
} as const;

export const FULL_GRAPH_EDGE_CAPABILITIES = {
  historianSupported: true,
  digitalTwinSupported: true,
  aiReasoningSupported: true,
  reportSupported: true,
} as const;
