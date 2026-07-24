export const CHEMICAL_DOSING_METADATA = {
  id: "chemical-dosing", title: "Chemical Dosing Health Index",
  engineeringDescription: "Inconsistent chemical dosing increases corrosion, scale, and program cost.",
  businessDescription: "Quantifies chemical dosing health index for water treatment intelligence.",
  engineeringReference: "Internal Treatment Chemical Program", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type ChemicalDosingMetadata = typeof CHEMICAL_DOSING_METADATA;
