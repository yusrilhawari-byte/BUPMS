export type CondensateReturnStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type CondensateReturnThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<CondensateReturnStatus, string>; };
export const CONDENSATE_RETURN_THRESHOLDS: CondensateReturnThresholds = {
  excellent: 90, healthy: 85, attention: 82, warning: 80, critical: 75,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
