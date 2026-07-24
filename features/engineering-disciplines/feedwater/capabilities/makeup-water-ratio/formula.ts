import { MAKEUP_WATER_RATIO_THRESHOLDS, type MakeupWaterRatioStatus } from "./thresholds";
import type { MakeupWaterRatioVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type MakeupWaterRatioCalculationResult = {
  makeupWaterRatio: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: MakeupWaterRatioStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): MakeupWaterRatioStatus {
  const { excellent, healthy, attention, warning, critical } = MAKEUP_WATER_RATIO_THRESHOLDS;
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > attention) return "attention";
  if (metric > healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateMakeupWaterRatio(variables: MakeupWaterRatioVariables): MakeupWaterRatioCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.makeupWaterFlow.value / (variables.condensateReturnFlow.value + variables.makeupWaterFlow.value)) * 100, 1);
  const { healthy } = MAKEUP_WATER_RATIO_THRESHOLDS;
  const deviationFromTarget = round(metric - 15, 1);
  const performanceIndex = round(metric > 0 ? (healthy / metric) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    makeupWaterRatio: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "MWD = makeup flow / (condensate + makeup) × 100 = " + metric + " %. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: MAKEUP_WATER_RATIO_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
