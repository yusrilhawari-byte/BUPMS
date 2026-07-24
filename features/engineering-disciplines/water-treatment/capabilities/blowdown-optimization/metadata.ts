export const BLOWDOWN_OPTIMIZATION_METADATA = {
  id: "blowdown-optimization", title: "Blowdown Optimization Index",
  engineeringDescription: "Excessive blowdown wastes energy and water; insufficient blowdown elevates conductivity.",
  businessDescription: "Quantifies blowdown optimization index for water treatment intelligence.",
  engineeringReference: "Boiler Blowdown Best Practice", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type BlowdownOptimizationMetadata = typeof BLOWDOWN_OPTIMIZATION_METADATA;
