/**
 * Engineering Opportunity platform metadata.
 */

export type OpportunityCapabilityMetadata = {
  historianReady: boolean;
  digitalTwinReady: boolean;
  aiReady: boolean;
  plannerReady: boolean;
  cmmsReady: boolean;
  erpReady: boolean;
  reportReady: boolean;
  multiPlantReady: boolean;
};

export const ENGINEERING_OPPORTUNITY_CAPABILITIES: OpportunityCapabilityMetadata =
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

export const ENGINEERING_OPPORTUNITY_MODULE_METADATA = {
  id: "engineering-opportunity",
  title: "Engineering Opportunity Engine",
  description:
    "Proactive engineering improvement and optimization opportunity detection.",
  version: "1.0.0",
  engineeringOwner: "BUPMS Continuous Improvement",
  engineeringReference:
    "Opportunity Detection Framework · Optimization Layer Standard",
} as const;
