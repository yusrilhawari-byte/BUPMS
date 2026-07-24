import { OXYGEN_THRESHOLDS, type OxygenStatus } from "./thresholds";
import type { OxygenVariables } from "./variables";

export type OxygenCalculationResult = {
  o2Percent: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: OxygenStatus; statusLabel: string;
};

function evaluateStatus(metric: number): OxygenStatus {
  const { excellent, normal, warning, critical } = OXYGEN_THRESHOLDS;
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateOxygen(variables: OxygenVariables): OxygenCalculationResult {
  const metric = round(variables.o2Measured.value, 1);
  const { normal, statusLabels } = OXYGEN_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(metric > 0 ? (normal / metric) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    o2Percent: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "O₂ deviation = O₂_measured - O₂_target = " + metric + " %.",
    status, statusLabel: statusLabels[status],
  };
}
