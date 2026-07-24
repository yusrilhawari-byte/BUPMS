export const OVERALL_WATER_TREATMENT_METADATA = {
  id: "overall-water-treatment", title: "Overall Water Treatment Health",
  engineeringDescription: "Aggregate water treatment health across softening, chemistry, blowdown, and deaeration.",
  businessDescription: "Quantifies overall water treatment health for water treatment intelligence.",
  engineeringReference: "Integrated Water Treatment Assessment", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type OverallWaterTreatmentMetadata = typeof OVERALL_WATER_TREATMENT_METADATA;
