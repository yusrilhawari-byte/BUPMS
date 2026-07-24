export type ResinHealthStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type ResinHealthThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<ResinHealthStatus, string>; };
export const RESIN_HEALTH_THRESHOLDS: ResinHealthThresholds = {
  excellent: 90, healthy: 85, attention: 82, warning: 78, critical: 70,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
