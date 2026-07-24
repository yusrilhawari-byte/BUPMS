/**
 * Water Treatment Intelligence discipline metadata.
 */

export const WATER_TREATMENT_DISCIPLINE_METADATA = {
  id: "water-treatment",
  title: "Water Treatment Intelligence",
  description:
    "Complete boiler water treatment engineering discipline — softening, chemistry, blowdown, cycles, and deaeration.",
  engineeringOwner: "Water Treatment Engineering Team",
  engineeringReference:
    "ASME Boiler Water Treatment · NALCO Water Handbook · Internal Treatment Standard",
  category: "water-treatment",
  version: "1.0.0",
} as const;

export type WaterTreatmentDisciplineMetadata =
  typeof WATER_TREATMENT_DISCIPLINE_METADATA;
