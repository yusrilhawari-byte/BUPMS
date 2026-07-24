/**
 * Boiler Efficiency capability metadata.
 * Single source of truth for capability identity and engineering traceability.
 */

export const BOILER_EFFICIENCY_METADATA = {
  id: "boiler-efficiency",
  title: "Boiler Efficiency Analysis",
  engineeringDescription:
    "Direct-method thermal efficiency calculation per ASME PTC 4. Compares steam energy output against fuel energy input to quantify combustion and heat transfer performance.",
  businessDescription:
    "Enables Utility Supervisors to understand current boiler efficiency, deviation from target, and the operational cost impact without manual spreadsheet calculations.",
  engineeringReference: "ASME PTC 4",
  engineeringOwner: "Boiler Engineering Team",
  unit: "%",
  category: "boiler",
} as const;

export type BoilerEfficiencyMetadata = typeof BOILER_EFFICIENCY_METADATA;
