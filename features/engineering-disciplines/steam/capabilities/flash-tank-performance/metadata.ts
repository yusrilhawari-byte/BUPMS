export const FLASH_TANK_PERFORMANCE_METADATA = {
  id: "flash-tank-performance", title: "Flash Tank Recovery Index",
  engineeringDescription: "Low flash tank recovery wastes condensate energy and increases fuel demand.",
  businessDescription: "Quantifies flash tank recovery index for steam intelligence.",
  engineeringReference: "Energy Recovery Best Practice", engineeringOwner: "Steam Engineering Team",
  unit: "index", displayPrecision: 0, category: "steam",
} as const;
export type FlashTankPerformanceMetadata = typeof FLASH_TANK_PERFORMANCE_METADATA;
