export const STEAM_DISTRIBUTION_METADATA = {
  id: "steam-distribution", title: "Steam Distribution Index",
  engineeringDescription: "Steam distribution losses reduce effective energy delivery to process users.",
  businessDescription: "Quantifies steam distribution index for steam intelligence.",
  engineeringReference: "ISO 50001 · Distribution Loss", engineeringOwner: "Steam Engineering Team",
  unit: "index", displayPrecision: 0, category: "steam",
} as const;
export type SteamDistributionMetadata = typeof STEAM_DISTRIBUTION_METADATA;
