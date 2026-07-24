/**
 * Root Cause Reasoning platform metadata.
 */

export type ReasoningCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReasoningReady: boolean;
  plannerReady: boolean;
  cmmsReady: boolean;
  erpReady: boolean;
  reportReady: boolean;
  multiPlantReady: boolean;
};

export const ROOT_CAUSE_REASONING_CAPABILITIES: ReasoningCapabilityMetadata = {
  historianReady: true,
  digitalTwinReady: true,
  aiReasoningReady: true,
  plannerReady: true,
  cmmsReady: true,
  erpReady: true,
  reportReady: true,
  multiPlantReady: true,
};

export const ROOT_CAUSE_REASONING_MODULE_METADATA = {
  id: "root-cause-reasoning",
  title: "Root Cause Reasoning Engine",
  description:
    "Deterministic engineering reasoning chains explaining WHY problems occur across all disciplines.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Reliability Engineering",
  engineeringReference:
    "Root Cause Analysis Standard · Cross-Discipline Reasoning Framework",
} as const;
