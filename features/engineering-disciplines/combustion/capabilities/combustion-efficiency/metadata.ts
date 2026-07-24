export const COMBUSTION_EFFICIENCY_METADATA = {
  id: "combustion-efficiency",
  title: "Combustion Efficiency Analysis",
  engineeringDescription: "Combustion efficiency below target indicates fuel energy not fully converted to useful heat.",
  businessDescription: "Quantifies combustion efficiency analysis against engineering targets for combustion intelligence.",
  engineeringReference: "ASME PTC 4 · NFPA 85",
  engineeringOwner: "Combustion Engineering Team",
  unit: "%",
  displayPrecision: 1,
  category: "combustion",
} as const;

export type CombustionEfficiencyMetadata = typeof COMBUSTION_EFFICIENCY_METADATA;
