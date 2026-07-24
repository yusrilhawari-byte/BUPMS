export const FEEDWATER_PERFORMANCE_METADATA = {
  id: "feedwater-performance", title: "Feedwater Performance Index",
  engineeringDescription: "Composite feedwater system performance below target indicates system-wide delivery or recovery degradation.",
  businessDescription: "Quantifies feedwater performance index for feedwater intelligence.",
  engineeringReference: "ASME PTC 4 · Plant Benchmark", engineeringOwner: "Feedwater Engineering Team",
  unit: "index", displayPrecision: 0, category: "feedwater",
} as const;
export type FeedwaterPerformanceMetadata = typeof FEEDWATER_PERFORMANCE_METADATA;
