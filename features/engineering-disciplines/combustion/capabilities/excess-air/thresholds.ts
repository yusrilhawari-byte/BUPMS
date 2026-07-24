export type ExcessAirStatus = "excellent" | "normal" | "warning" | "critical";

export type ExcessAirThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "lower-is-better";
  statusLabels: Record<ExcessAirStatus, string>;
};

export const EXCESS_AIR_THRESHOLDS: ExcessAirThresholds = {
  excellent: 15, normal: 20, warning: 25, critical: 30,
  direction: "lower-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: ExcessAirStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
