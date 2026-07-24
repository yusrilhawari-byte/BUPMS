export const STEAM_TEMPERATURE_METADATA = {
  id: "steam-temperature", title: "Steam Temperature Stability",
  engineeringDescription: "Low steam temperature increases moisture carryover and reduces effective energy delivery.",
  businessDescription: "Quantifies steam temperature stability for steam intelligence.",
  engineeringReference: "ASME PTC 6 · Superheat Control", engineeringOwner: "Steam Engineering Team",
  unit: "index", displayPrecision: 0, category: "steam",
} as const;
export type SteamTemperatureMetadata = typeof STEAM_TEMPERATURE_METADATA;
