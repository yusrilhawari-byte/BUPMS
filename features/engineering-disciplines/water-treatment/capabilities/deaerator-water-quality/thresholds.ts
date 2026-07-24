export type DeaeratorWaterQualityStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type DeaeratorWaterQualityThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<DeaeratorWaterQualityStatus, string>; };
export const DEAERATOR_WATER_QUALITY_THRESHOLDS: DeaeratorWaterQualityThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 80, critical: 72,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
