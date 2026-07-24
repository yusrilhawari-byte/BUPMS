export type CyclesOfConcentrationStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type CyclesOfConcentrationThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<CyclesOfConcentrationStatus, string>; };
export const CYCLES_OF_CONCENTRATION_THRESHOLDS: CyclesOfConcentrationThresholds = {
  excellent: 90, healthy: 85, attention: 82, warning: 75, critical: 65,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
