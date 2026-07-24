export const STEAM_QUALITY_METADATA = {
  id: "steam-quality", title: "Steam Quality Index",
  engineeringDescription: "Low steam quality increases erosion risk and reduces usable heat content.",
  businessDescription: "Quantifies steam quality index for steam intelligence.",
  engineeringReference: "ASME PTC 6 · Steam Dryness", engineeringOwner: "Steam Engineering Team",
  unit: "%", displayPrecision: 1, category: "steam",
} as const;
export type SteamQualityMetadata = typeof STEAM_QUALITY_METADATA;
