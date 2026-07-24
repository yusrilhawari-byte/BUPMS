export const STEAM_HEADER_METADATA = {
  id: "steam-header", title: "Steam Header Performance",
  engineeringDescription: "Low header pressure indicates distribution losses between boiler and plant header.",
  businessDescription: "Quantifies steam header performance for steam intelligence.",
  engineeringReference: "Plant Steam Distribution Standard", engineeringOwner: "Steam Engineering Team",
  unit: "index", displayPrecision: 0, category: "steam",
} as const;
export type SteamHeaderMetadata = typeof STEAM_HEADER_METADATA;
