/**
 * Engineering asset operational status.
 */

export const ASSET_STATUSES = [
  "operational",
  "standby",
  "maintenance",
  "offline",
  "alarm",
  "unknown",
] as const;

export type AssetStatus = (typeof ASSET_STATUSES)[number];

export const ASSET_STATUS_LABELS: Record<AssetStatus, string> = {
  operational: "Operational",
  standby: "Standby",
  maintenance: "Maintenance",
  offline: "Offline",
  alarm: "Alarm",
  unknown: "Unknown",
};
