export type SteamQualityStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type SteamQualityThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<SteamQualityStatus, string>; };
export const STEAM_QUALITY_THRESHOLDS: SteamQualityThresholds = {
  excellent: 98, healthy: 96, attention: 93, warning: 94, critical: 92,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
