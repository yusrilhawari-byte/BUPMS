export const STEAM_DEMAND_METADATA = {
  id: "steam-demand", title: "Steam Demand Matching",
  engineeringDescription: "Demand exceeding production indicates steam capacity limitation or load imbalance.",
  businessDescription: "Quantifies steam demand matching for steam intelligence.",
  engineeringReference: "Plant Load Matching Benchmark", engineeringOwner: "Steam Engineering Team",
  unit: "index", displayPrecision: 0, category: "steam",
} as const;
export type SteamDemandMetadata = typeof STEAM_DEMAND_METADATA;
