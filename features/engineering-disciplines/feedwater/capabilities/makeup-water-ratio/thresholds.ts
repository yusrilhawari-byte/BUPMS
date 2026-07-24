export type MakeupWaterRatioStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type MakeupWaterRatioThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "lower-is-better"; statusLabels: Record<MakeupWaterRatioStatus, string>; };
export const MAKEUP_WATER_RATIO_THRESHOLDS: MakeupWaterRatioThresholds = {
  excellent: 12, healthy: 15, attention: 18, warning: 18, critical: 22,
  direction: "lower-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
