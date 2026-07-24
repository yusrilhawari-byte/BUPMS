export const SOFTENER_PERFORMANCE_METADATA = {
  id: "softener-performance", title: "Softener Performance Index",
  engineeringDescription: "Low softener service capacity or regeneration efficiency increases hardness breakthrough risk.",
  businessDescription: "Quantifies softener performance index for water treatment intelligence.",
  engineeringReference: "ASME Water Treatment · Softener Performance", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type SoftenerPerformanceMetadata = typeof SOFTENER_PERFORMANCE_METADATA;
