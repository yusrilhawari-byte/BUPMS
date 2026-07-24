export const CYCLES_OF_CONCENTRATION_METADATA = {
  id: "cycles-of-concentration", title: "Cycles Of Concentration Index",
  engineeringDescription: "Low cycles of concentration increase makeup water demand and chemical consumption.",
  businessDescription: "Quantifies cycles of concentration index for water treatment intelligence.",
  engineeringReference: "Water Efficiency · Cycles of Concentration", engineeringOwner: "Water Treatment Engineering Team",
  unit: "index", displayPrecision: 0, category: "water-treatment",
} as const;
export type CyclesOfConcentrationMetadata = typeof CYCLES_OF_CONCENTRATION_METADATA;
