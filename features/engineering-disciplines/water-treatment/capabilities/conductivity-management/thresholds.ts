export type ConductivityManagementStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type ConductivityManagementThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<ConductivityManagementStatus, string>; };
export const CONDUCTIVITY_MANAGEMENT_THRESHOLDS: ConductivityManagementThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 80, critical: 72,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
