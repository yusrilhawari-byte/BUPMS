/**
 * Boiler Health Index metadata.
 */

export const BOILER_HEALTH_METADATA = {
  id: "boiler-health-index",
  title: "Boiler Health Index",
  description:
    "Executive engineering summary for a single boiler — highest abstraction before AI, reporting, and fleet analytics.",
  version: "1.0.0",
  engineeringOwner: "Plant Engineering Team",
} as const;

export type BoilerHealthMetadata = typeof BOILER_HEALTH_METADATA;
