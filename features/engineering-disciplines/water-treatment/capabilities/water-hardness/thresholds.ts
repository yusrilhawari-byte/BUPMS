export type WaterHardnessStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type WaterHardnessThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<WaterHardnessStatus, string>; };
export const WATER_HARDNESS_THRESHOLDS: WaterHardnessThresholds = {
  excellent: 95, healthy: 90, attention: 87, warning: 82, critical: 75,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
