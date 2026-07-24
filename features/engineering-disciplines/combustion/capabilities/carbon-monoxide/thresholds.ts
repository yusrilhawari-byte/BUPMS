export type CarbonMonoxideStatus = "excellent" | "normal" | "warning" | "critical";

export type CarbonMonoxideThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "lower-is-better";
  statusLabels: Record<CarbonMonoxideStatus, string>;
};

export const CARBON_MONOXIDE_THRESHOLDS: CarbonMonoxideThresholds = {
  excellent: 15, normal: 25, warning: 40, critical: 100,
  direction: "lower-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: CarbonMonoxideStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
