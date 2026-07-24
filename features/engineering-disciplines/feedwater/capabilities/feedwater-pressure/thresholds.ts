export type FeedwaterPressureStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type FeedwaterPressureThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<FeedwaterPressureStatus, string>; };
export const FEEDWATER_PRESSURE_THRESHOLDS: FeedwaterPressureThresholds = {
  excellent: 95, healthy: 90, attention: 87, warning: 85, critical: 80,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
