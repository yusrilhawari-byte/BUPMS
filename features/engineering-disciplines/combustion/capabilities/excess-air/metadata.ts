export const EXCESS_AIR_METADATA = {
  id: "excess-air",
  title: "Excess Air Analysis",
  engineeringDescription: "Elevated excess air increases flue gas mass flow and stack heat loss without proportional steam gain.",
  businessDescription: "Quantifies excess air analysis against engineering targets for combustion intelligence.",
  engineeringReference: "ASME PTC 4 · Burner OEM Manual",
  engineeringOwner: "Combustion Engineering Team",
  unit: "%",
  displayPrecision: 1,
  category: "combustion",
} as const;

export type ExcessAirMetadata = typeof EXCESS_AIR_METADATA;
