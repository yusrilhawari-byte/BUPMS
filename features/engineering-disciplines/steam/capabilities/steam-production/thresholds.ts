export type SteamProductionStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type SteamProductionThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<SteamProductionStatus, string>; };
export const STEAM_PRODUCTION_THRESHOLDS: SteamProductionThresholds = {
  excellent: 95, healthy: 90, attention: 87, warning: 85, critical: 80,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
