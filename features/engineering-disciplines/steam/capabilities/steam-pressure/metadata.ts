export const STEAM_PRESSURE_METADATA = {
  id: "steam-pressure", title: "Steam Pressure Stability",
  engineeringDescription: "Steam pressure instability affects downstream process control and energy delivery.",
  businessDescription: "Quantifies steam pressure stability for steam intelligence.",
  engineeringReference: "ASME PTC 6 · Pressure Control", engineeringOwner: "Steam Engineering Team",
  unit: "index", displayPrecision: 0, category: "steam",
} as const;
export type SteamPressureMetadata = typeof STEAM_PRESSURE_METADATA;
