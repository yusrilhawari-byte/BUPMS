export type EconomizerPerformanceStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type EconomizerPerformanceThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<EconomizerPerformanceStatus, string>; };
export const ECONOMIZER_PERFORMANCE_THRESHOLDS: EconomizerPerformanceThresholds = {
  excellent: 90, healthy: 85, attention: 82, warning: 80, critical: 75,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
