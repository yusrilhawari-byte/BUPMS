export type OxygenStatus = "excellent" | "normal" | "warning" | "critical";

export type OxygenThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "lower-is-better";
  statusLabels: Record<OxygenStatus, string>;
};

export const OXYGEN_THRESHOLDS: OxygenThresholds = {
  excellent: 3, normal: 3.5, warning: 4, critical: 5,
  direction: "lower-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: OxygenStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
