export type BurnerPerformanceStatus = "excellent" | "normal" | "warning" | "critical";

export type BurnerPerformanceThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "higher-is-better";
  statusLabels: Record<BurnerPerformanceStatus, string>;
};

export const BURNER_PERFORMANCE_THRESHOLDS: BurnerPerformanceThresholds = {
  excellent: 92, normal: 90, warning: 85, critical: 80,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: BurnerPerformanceStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
