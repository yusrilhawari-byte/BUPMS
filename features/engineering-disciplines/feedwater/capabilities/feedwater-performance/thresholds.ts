export type FeedwaterPerformanceStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type FeedwaterPerformanceThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<FeedwaterPerformanceStatus, string>; };
export const FEEDWATER_PERFORMANCE_THRESHOLDS: FeedwaterPerformanceThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 84, critical: 80,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
