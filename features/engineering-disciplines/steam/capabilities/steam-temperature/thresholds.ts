export type SteamTemperatureStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type SteamTemperatureThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<SteamTemperatureStatus, string>; };
export const STEAM_TEMPERATURE_THRESHOLDS: SteamTemperatureThresholds = {
  excellent: 95, healthy: 90, attention: 87, warning: 85, critical: 80,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
