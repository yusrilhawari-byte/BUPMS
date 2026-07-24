import { CARBON_DIOXIDE_THRESHOLDS, type CarbonDioxideStatus } from "./thresholds";
import type { CarbonDioxideVariables } from "./variables";

export type CarbonDioxideCalculationResult = {
  co2Percent: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: CarbonDioxideStatus; statusLabel: string;
};

function evaluateStatus(metric: number): CarbonDioxideStatus {
  const { excellent, normal, warning, critical } = CARBON_DIOXIDE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateCarbonDioxide(variables: CarbonDioxideVariables): CarbonDioxideCalculationResult {
  const metric = round(variables.co2Measured.value, 1);
  const { normal, statusLabels } = CARBON_DIOXIDE_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(normal > 0 ? (metric / normal) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    co2Percent: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "CO₂ deviation = CO₂_measured - CO₂_target = " + metric + " %.",
    status, statusLabel: statusLabels[status],
  };
}
