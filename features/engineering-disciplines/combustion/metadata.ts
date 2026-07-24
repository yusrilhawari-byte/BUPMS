/**
 * Combustion Intelligence discipline metadata.
 */

export const COMBUSTION_DISCIPLINE_METADATA = {
  id: "combustion",
  title: "Combustion Intelligence",
  description:
    "Engineering discipline aggregating all combustion-related capabilities into a single intelligence result.",
  engineeringOwner: "Combustion Engineering Team",
  engineeringReference: "ASME PTC 4 · NFPA 85 · ISO 50001",
  category: "combustion",
  version: "1.0.0",
} as const;

export type CombustionDisciplineMetadata = typeof COMBUSTION_DISCIPLINE_METADATA;
