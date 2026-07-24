export const CARBON_MONOXIDE_METADATA = {
  id: "carbon-monoxide",
  title: "CO Analysis",
  engineeringDescription: "Elevated CO indicates incomplete combustion or localized flame impingement requiring burner inspection.",
  businessDescription: "Quantifies co analysis against engineering targets for combustion intelligence.",
  engineeringReference: "NFPA 85 · EPA Combustion Guidelines",
  engineeringOwner: "Combustion Engineering Team",
  unit: "ppm",
  displayPrecision: 0,
  category: "combustion",
} as const;

export type CarbonMonoxideMetadata = typeof CARBON_MONOXIDE_METADATA;
