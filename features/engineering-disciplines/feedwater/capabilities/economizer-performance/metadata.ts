export const ECONOMIZER_PERFORMANCE_METADATA = {
  id: "economizer-performance", title: "Economizer Performance Index",
  engineeringDescription: "Economizer effectiveness below target confirms reduced feedwater heat recovery.",
  businessDescription: "Quantifies economizer performance index for feedwater intelligence.",
  engineeringReference: "ASME PTC 4 · Heat Recovery", engineeringOwner: "Feedwater Engineering Team",
  unit: "index", displayPrecision: 0, category: "feedwater",
} as const;
export type EconomizerPerformanceMetadata = typeof ECONOMIZER_PERFORMANCE_METADATA;
