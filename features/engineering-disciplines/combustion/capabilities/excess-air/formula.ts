import { EXCESS_AIR_THRESHOLDS, type ExcessAirStatus } from "./thresholds";
import type { ExcessAirVariables } from "./variables";

export type ExcessAirCalculationResult = {
  excessAirPercent: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: ExcessAirStatus; statusLabel: string;
};

function evaluateStatus(metric: number): ExcessAirStatus {
  const { excellent, normal, warning, critical } = EXCESS_AIR_THRESHOLDS;
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateExcessAir(variables: ExcessAirVariables): ExcessAirCalculationResult {
  const metric = round(((variables.o2Measured.value / (21 - variables.o2Measured.value)) / (3.5 / (21 - 3.5)) - 1) * 100, 1);
  const { normal, statusLabels } = EXCESS_AIR_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(metric > 0 ? (normal / metric) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    excessAirPercent: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "EA = ((O₂_measured / (21 - O₂_measured)) / (O₂_stoich / (21 - O₂_stoich)) - 1) × 100 = " + metric + " %.",
    status, statusLabel: statusLabels[status],
  };
}
