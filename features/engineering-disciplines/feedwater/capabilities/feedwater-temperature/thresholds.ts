export type FeedwaterTemperatureStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type FeedwaterTemperatureThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<FeedwaterTemperatureStatus, string>; };
export const FEEDWATER_TEMPERATURE_THRESHOLDS: FeedwaterTemperatureThresholds = {
  excellent: 110, healthy: 105, attention: 102, warning: 102, critical: 98,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
