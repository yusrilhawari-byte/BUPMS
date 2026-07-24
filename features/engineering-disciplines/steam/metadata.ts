/**
 * Steam Intelligence discipline metadata.
 */

export const STEAM_DISCIPLINE_METADATA = {
  id: "steam",
  title: "Steam Intelligence",
  description:
    "Complete steam system engineering discipline — generation, distribution, utilization, and energy delivery.",
  engineeringOwner: "Steam Engineering Team",
  engineeringReference: "ASME PTC 6 · ISO 50001 · Plant Steam Distribution Standard",
  category: "steam",
  version: "1.0.0",
} as const;

export type SteamDisciplineMetadata = typeof STEAM_DISCIPLINE_METADATA;
