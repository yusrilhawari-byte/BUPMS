import { CARBON_MONOXIDE_THRESHOLDS, type CarbonMonoxideStatus } from "./thresholds";
import type { CarbonMonoxideVariables } from "./variables";

export type CarbonMonoxideCalculationResult = {
  coPpm: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: CarbonMonoxideStatus; statusLabel: string;
};

function evaluateStatus(metric: number): CarbonMonoxideStatus {
  const { excellent, normal, warning, critical } = CARBON_MONOXIDE_THRESHOLDS;
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateCarbonMonoxide(variables: CarbonMonoxideVariables): CarbonMonoxideCalculationResult {
  const metric = round(variables.coMeasured.value, 0);
  const { normal, statusLabels } = CARBON_MONOXIDE_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(metric > 0 ? (normal / metric) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    coPpm: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "CO deviation = CO_measured - CO_target = " + metric + " ppm.",
    status, statusLabel: statusLabels[status],
  };
}
