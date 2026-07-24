export const FEEDWATER_PRESSURE_METADATA = {
  id: "feedwater-pressure", title: "Pressure Stability Index",
  engineeringDescription: "Pressure instability indicates hydraulic control or pump delivery issues.",
  businessDescription: "Quantifies pressure stability index for feedwater intelligence.",
  engineeringReference: "Hydraulic Stability Benchmark", engineeringOwner: "Feedwater Engineering Team",
  unit: "index", displayPrecision: 0, category: "feedwater",
} as const;
export type FeedwaterPressureMetadata = typeof FEEDWATER_PRESSURE_METADATA;
