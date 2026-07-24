export const WATER_HARDNESS_METADATA = {
  id: "water-hardness", title: "Water Hardness Index",
  engineeringDescription: "Elevated outlet hardness indicates softener breakthrough or inadequate treatment.",
  businessDescription: "Quantifies water hardness index for water treatment intelligence.",
  engineeringReference: "Boiler Water Hardness Standard", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type WaterHardnessMetadata = typeof WATER_HARDNESS_METADATA;
