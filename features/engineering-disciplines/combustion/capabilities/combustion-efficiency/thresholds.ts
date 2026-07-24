export type CombustionEfficiencyStatus = "excellent" | "normal" | "warning" | "critical";

export type CombustionEfficiencyThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "higher-is-better";
  statusLabels: Record<CombustionEfficiencyStatus, string>;
};

export const COMBUSTION_EFFICIENCY_THRESHOLDS: CombustionEfficiencyThresholds = {
  excellent: 97, normal: 96, warning: 94, critical: 92,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: CombustionEfficiencyStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
