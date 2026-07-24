/**
 * Fleet Intelligence platform metadata.
 */

export type FleetIntelligenceCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  executiveReady: boolean;
  fleetReady: boolean;
  reportReady: boolean;
  mobileReady: boolean;
};

export const FLEET_INTELLIGENCE_CAPABILITIES: FleetIntelligenceCapabilityMetadata =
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

export const FLEET_INTELLIGENCE_MODULE_METADATA = {
  id: "fleet-intelligence",
  title: "Boiler Fleet Intelligence Engine",
  description:
    "Plant intelligence layer — aggregates boiler intelligence into fleet result.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Fleet Engineering",
  engineeringReference: "Fleet Intelligence Framework · Plant Overview Standard",
} as const;
