export type CarbonDioxideStatus = "excellent" | "normal" | "warning" | "critical";

export type CarbonDioxideThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "higher-is-better";
  statusLabels: Record<CarbonDioxideStatus, string>;
};

export const CARBON_DIOXIDE_THRESHOLDS: CarbonDioxideThresholds = {
  excellent: 11.5, normal: 11, warning: 10.5, critical: 10,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: CarbonDioxideStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
