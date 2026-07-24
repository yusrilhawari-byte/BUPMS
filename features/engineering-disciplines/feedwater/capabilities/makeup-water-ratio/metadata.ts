export const MAKEUP_WATER_RATIO_METADATA = {
  id: "makeup-water-ratio", title: "Makeup Water Dependency",
  engineeringDescription: "High makeup water dependency indicates steam loss or condensate system degradation.",
  businessDescription: "Quantifies makeup water dependency for feedwater intelligence.",
  engineeringReference: "Plant Water Balance", engineeringOwner: "Feedwater Engineering Team",
  unit: "%", displayPrecision: 1, category: "feedwater",
} as const;
export type MakeupWaterRatioMetadata = typeof MAKEUP_WATER_RATIO_METADATA;
