/**
 * Boiler Efficiency threshold definitions.
 * UI must never contain threshold values — import from here only.
 */

export type EfficiencyStatus = "healthy" | "warning" | "critical";

export type BoilerEfficiencyThresholds = {
  target: number;
  warning: number;
  critical: number;
  direction: "higher-is-better";
  statusLabels: Record<EfficiencyStatus, string>;
};

export const BOILER_EFFICIENCY_THRESHOLDS: BoilerEfficiencyThresholds = {
  target: 88,
  warning: 85,
  critical: 82,
  direction: "higher-is-better",
  statusLabels: {
    healthy: "On Target",
    warning: "Below Target",
    critical: "Critical Deviation",
  },
};
