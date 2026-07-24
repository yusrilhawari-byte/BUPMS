import { DEAERATOR_WATER_QUALITY_THRESHOLDS, type DeaeratorWaterQualityStatus } from "./thresholds";
import type { DeaeratorWaterQualityVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type DeaeratorWaterQualityCalculationResult = {
  deaeratorWaterQualityIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: DeaeratorWaterQualityStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): DeaeratorWaterQualityStatus {
  const { excellent, healthy, attention, warning, critical } = DEAERATOR_WATER_QUALITY_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateDeaeratorWaterQuality(variables: DeaeratorWaterQualityVariables): DeaeratorWaterQualityCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(variables.deaeratorEffectiveness.value * 100 - variables.dissolvedOxygen.value * 0.9, 1);
  const { healthy } = DEAERATOR_WATER_QUALITY_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    deaeratorWaterQualityIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "DWQI = deaerator effectiveness - dissolved oxygen penalty = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: DEAERATOR_WATER_QUALITY_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
