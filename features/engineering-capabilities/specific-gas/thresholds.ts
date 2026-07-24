/**
 * Specific Gas Consumption threshold definitions.
 * UI must never contain threshold values — import from here only.
 */

export type SpecificGasStatus =
  | "excellent"
  | "normal"
  | "warning"
  | "critical";

export type SpecificGasThresholds = {
  excellent: number;
  normal: number;
  warning: number;
  critical: number;
  direction: "lower-is-better";
  statusLabels: Record<SpecificGasStatus, string>;
};

export const SPECIFIC_GAS_THRESHOLDS: SpecificGasThresholds = {
  excellent: 80,
  normal: 83,
  warning: 86,
  critical: 90,
  direction: "lower-is-better",
  statusLabels: {
    excellent: "Excellent",
    normal: "Normal",
    warning: "Warning",
    critical: "Critical",
  },
};

/** Maps capability status to workspace HealthStatus for KPI display. */
export type KpiHealthStatus = "healthy" | "warning" | "critical";

export function toKpiHealthStatus(status: SpecificGasStatus): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
