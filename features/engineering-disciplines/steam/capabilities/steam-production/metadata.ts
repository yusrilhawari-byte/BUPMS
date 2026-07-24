export const STEAM_PRODUCTION_METADATA = {
  id: "steam-production", title: "Steam Production Index",
  engineeringDescription: "Steam production below target at high boiler load indicates generation or capacity limitation.",
  businessDescription: "Quantifies steam production index for steam intelligence.",
  engineeringReference: "ASME PTC 6 · Steam Generation", engineeringOwner: "Steam Engineering Team",
  unit: "index", displayPrecision: 0, category: "steam",
} as const;
export type SteamProductionMetadata = typeof STEAM_PRODUCTION_METADATA;
