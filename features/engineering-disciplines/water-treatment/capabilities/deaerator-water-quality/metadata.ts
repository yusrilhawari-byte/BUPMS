export const DEAERATOR_WATER_QUALITY_METADATA = {
  id: "deaerator-water-quality", title: "Deaerator Water Quality Index",
  engineeringDescription: "High dissolved oxygen after deaeration increases corrosion and chemical demand.",
  businessDescription: "Quantifies deaerator water quality index for water treatment intelligence.",
  engineeringReference: "Deaerator Performance Standard", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type DeaeratorWaterQualityMetadata = typeof DEAERATOR_WATER_QUALITY_METADATA;
