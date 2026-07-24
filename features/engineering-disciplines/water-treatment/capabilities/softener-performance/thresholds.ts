export type SoftenerPerformanceStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type SoftenerPerformanceThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<SoftenerPerformanceStatus, string>; };
export const SOFTENER_PERFORMANCE_THRESHOLDS: SoftenerPerformanceThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 82, critical: 75,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
