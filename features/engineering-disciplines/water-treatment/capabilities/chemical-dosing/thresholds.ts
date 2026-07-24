export type ChemicalDosingStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type ChemicalDosingThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<ChemicalDosingStatus, string>; };
export const CHEMICAL_DOSING_THRESHOLDS: ChemicalDosingThresholds = {
  excellent: 90, healthy: 86, attention: 83, warning: 78, critical: 70,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
