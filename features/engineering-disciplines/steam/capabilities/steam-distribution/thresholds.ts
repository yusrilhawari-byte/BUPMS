export type SteamDistributionStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type SteamDistributionThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<SteamDistributionStatus, string>; };
export const STEAM_DISTRIBUTION_THRESHOLDS: SteamDistributionThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 82, critical: 75,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
