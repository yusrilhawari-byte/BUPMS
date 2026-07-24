export type BlowdownOptimizationStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type BlowdownOptimizationThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<BlowdownOptimizationStatus, string>; };
export const BLOWDOWN_OPTIMIZATION_THRESHOLDS: BlowdownOptimizationThresholds = {
  excellent: 90, healthy: 85, attention: 82, warning: 78, critical: 70,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
