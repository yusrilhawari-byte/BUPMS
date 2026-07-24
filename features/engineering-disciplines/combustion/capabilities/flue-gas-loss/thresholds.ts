export type FlueGasLossStatus = "excellent" | "normal" | "warning" | "critical";

export type FlueGasLossThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "lower-is-better";
  statusLabels: Record<FlueGasLossStatus, string>;
};

export const FLUE_GAS_LOSS_THRESHOLDS: FlueGasLossThresholds = {
  excellent: 4, normal: 4.5, warning: 5.5, critical: 6.5,
  direction: "lower-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: FlueGasLossStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
