export type FeedwaterPumpStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type FeedwaterPumpThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<FeedwaterPumpStatus, string>; };
export const FEEDWATER_PUMP_THRESHOLDS: FeedwaterPumpThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 84, critical: 78,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
