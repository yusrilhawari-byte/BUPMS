export const FLUE_GAS_LOSS_METADATA = {
  id: "flue-gas-loss",
  title: "Flue Gas Loss Analysis",
  engineeringDescription: "Flue gas loss above target confirms heat exiting via stack rather than transferred to steam.",
  businessDescription: "Quantifies flue gas loss analysis against engineering targets for combustion intelligence.",
  engineeringReference: "ASME PTC 4 · Siegert Method",
  engineeringOwner: "Combustion Engineering Team",
  unit: "%",
  displayPrecision: 1,
  category: "combustion",
} as const;

export type FlueGasLossMetadata = typeof FLUE_GAS_LOSS_METADATA;
