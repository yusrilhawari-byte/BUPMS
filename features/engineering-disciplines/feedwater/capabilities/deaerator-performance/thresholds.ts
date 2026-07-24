export type DeaeratorPerformanceStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type DeaeratorPerformanceThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<DeaeratorPerformanceStatus, string>; };
export const DEAERATOR_PERFORMANCE_THRESHOLDS: DeaeratorPerformanceThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 84, critical: 80,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
