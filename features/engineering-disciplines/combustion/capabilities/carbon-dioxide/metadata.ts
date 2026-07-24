export const CARBON_DIOXIDE_METADATA = {
  id: "carbon-dioxide",
  title: "CO₂ Analysis",
  engineeringDescription: "CO₂ below target with elevated O₂ indicates dilution from excess air rather than incomplete combustion.",
  businessDescription: "Quantifies co₂ analysis against engineering targets for combustion intelligence.",
  engineeringReference: "ASME PTC 4 · Combustion Stoichiometry",
  engineeringOwner: "Combustion Engineering Team",
  unit: "%",
  displayPrecision: 1,
  category: "combustion",
} as const;

export type CarbonDioxideMetadata = typeof CARBON_DIOXIDE_METADATA;
