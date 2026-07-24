/**
 * Risk Radar platform metadata.
 */

export type RiskRadarCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  executiveReady: boolean;
  fleetReady: boolean;
  reportReady: boolean;
  mobileReady: boolean;
};

export const RISK_RADAR_CAPABILITIES: RiskRadarCapabilityMetadata = {
  historianReady: true,
  digitalTwinReady: true,
  aiReady: true,
  plannerReady: true,
  executiveReady: true,
  fleetReady: true,
  reportReady: true,
  mobileReady: true,
};

export const RISK_RADAR_MODULE_METADATA = {
  id: "risk-radar",
  title: "Risk Radar Engine",
  description:
    "Predictive operational risk layer — interprets deterministic decision outputs only.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Risk Engineering",
  engineeringReference: "Risk Radar Framework · Emerging Risk Standard",
} as const;
