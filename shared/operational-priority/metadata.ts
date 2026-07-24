/**
 * Operational Priority platform metadata.
 */

export type OperationalPriorityCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  cmmsReady: boolean;
  erpReady: boolean;
  reportReady: boolean;
  multiPlantReady: boolean;
};

export const OPERATIONAL_PRIORITY_CAPABILITIES: OperationalPriorityCapabilityMetadata =
  {
    historianReady: true,
    digitalTwinReady: true,
    aiReady: true,
    plannerReady: true,
    cmmsReady: true,
    erpReady: true,
    reportReady: true,
    multiPlantReady: true,
  };

export const OPERATIONAL_PRIORITY_MODULE_METADATA = {
  id: "operational-priority",
  title: "Operational Priority Engine",
  description:
    "Single source of truth for operational prioritization across BUPMS.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Operations Engineering",
  engineeringReference:
    "Operational Decision Framework · Priority Queue Standard",
} as const;
