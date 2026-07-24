export type StackLossStatus = "excellent" | "normal" | "warning" | "critical";

export type StackLossThresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "lower-is-better";
  statusLabels: Record<StackLossStatus, string>;
};

export const STACK_LOSS_THRESHOLDS: StackLossThresholds = {
  excellent: 2.5, normal: 3, warning: 4, critical: 5,
  direction: "lower-is-better",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: StackLossStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
