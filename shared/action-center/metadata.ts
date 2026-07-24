/**
 * Action Center platform metadata.
 */

export type ActionCenterCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  cmmsReady: boolean;
  erpReady: boolean;
  fleetReady: boolean;
  executiveReady: boolean;
  reportReady: boolean;
  mobileReady: boolean;
};

export const ACTION_CENTER_CAPABILITIES: ActionCenterCapabilityMetadata = {
  historianReady: true,
  digitalTwinReady: true,
  aiReady: true,
  plannerReady: true,
  cmmsReady: true,
  erpReady: true,
  fleetReady: true,
  executiveReady: true,
  reportReady: true,
  mobileReady: true,
};

export const ACTION_CENTER_MODULE_METADATA = {
  id: "action-center",
  title: "Action Center Engine",
  description:
    "Unified operational execution layer — converts decision outputs into actionable work queue.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Operations Engineering",
  engineeringReference: "Action Center Framework · Execution Queue Standard",
} as const;
