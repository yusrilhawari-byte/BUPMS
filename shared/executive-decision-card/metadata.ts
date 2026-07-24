/**
 * Executive Decision Card platform metadata.
 */

export type ExecutiveCardCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  reportReady: boolean;
  executivePdfReady: boolean;
  multiPlantReady: boolean;
};

export const EXECUTIVE_DECISION_CARD_CAPABILITIES: ExecutiveCardCapabilityMetadata =
  {
    historianReady: true,
    digitalTwinReady: true,
    aiReady: true,
    plannerReady: true,
    reportReady: true,
    executivePdfReady: true,
    multiPlantReady: true,
  };

export const EXECUTIVE_DECISION_CARD_MODULE_METADATA = {
  id: "executive-decision-card",
  title: "Executive Decision Card Engine",
  description:
    "Single executive operational snapshot per boiler — aggregates all decision layers.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Executive Engineering",
  engineeringReference:
    "Executive Decision Framework · Single Boiler View Standard",
} as const;
