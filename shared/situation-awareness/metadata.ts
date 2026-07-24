/**
 * Situation Awareness platform metadata.
 */

export type SituationAwarenessCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  executiveReady: boolean;
  fleetReady: boolean;
  reportReady: boolean;
  mobileReady: boolean;
};

export const SITUATION_AWARENESS_CAPABILITIES: SituationAwarenessCapabilityMetadata =
  {
    historianReady: true,
    digitalTwinReady: true,
    aiReady: true,
    plannerReady: true,
    executiveReady: true,
    fleetReady: true,
    reportReady: true,
    mobileReady: true,
  };

export const SITUATION_AWARENESS_MODULE_METADATA = {
  id: "situation-awareness",
  title: "Situation Awareness Engine",
  description:
    "Determines current operational situation per boiler from existing decision outputs.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Operations Engineering",
  engineeringReference:
    "Situation Awareness Framework · Shift Handover Standard",
} as const;
