export type PhManagementStatus = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type PhManagementThresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "higher-is-better"; statusLabels: Record<PhManagementStatus, string>; };
export const PH_MANAGEMENT_THRESHOLDS: PhManagementThresholds = {
  excellent: 92, healthy: 88, attention: 85, warning: 80, critical: 72,
  direction: "higher-is-better",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
