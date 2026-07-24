export type OverallWaterTreatmentStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type OverallWaterTreatmentThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<OverallWaterTreatmentStatus, string>; };
export const OVERALL_WATER_TREATMENT_THRESHOLDS: OverallWaterTreatmentThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 80, critical: 72,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
