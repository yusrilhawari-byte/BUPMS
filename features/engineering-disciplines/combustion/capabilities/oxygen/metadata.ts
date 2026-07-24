export const OXYGEN_METADATA = {
  id: "oxygen",
  title: "O₂ Analysis",
  engineeringDescription: "O₂ above setpoint confirms excess combustion air contributing to efficiency loss.",
  businessDescription: "Quantifies o₂ analysis against engineering targets for combustion intelligence.",
  engineeringReference: "NFPA 85 · Burner Control Setpoint",
  engineeringOwner: "Combustion Engineering Team",
  unit: "%",
  displayPrecision: 1,
  category: "combustion",
} as const;

export type OxygenMetadata = typeof OXYGEN_METADATA;
