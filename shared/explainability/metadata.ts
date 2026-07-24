/**
 * Explainability platform metadata.
 */

export type ExplainabilityCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  cmmsReady: boolean;
  erpReady: boolean;
  reportReady: boolean;
  multiPlantReady: boolean;
};

export const EXPLAINABILITY_CAPABILITIES: ExplainabilityCapabilityMetadata = {
  historianReady: true,
  digitalTwinReady: true,
  aiReady: true,
  plannerReady: true,
  cmmsReady: true,
  erpReady: true,
  reportReady: true,
  multiPlantReady: true,
};

export const EXPLAINABILITY_MODULE_METADATA = {
  id: "explainability",
  title: "Explainable Root Cause Engine",
  description:
    "Deterministic engineering explanation layer explaining WHY conclusions were selected.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Reliability Engineering",
  engineeringReference:
    "Explainable AI Contract · Engineering Narrative Framework",
} as const;
