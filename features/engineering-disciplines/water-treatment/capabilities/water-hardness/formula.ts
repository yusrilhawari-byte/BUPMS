import { WATER_HARDNESS_THRESHOLDS, type WaterHardnessStatus } from "./thresholds";
import type { WaterHardnessVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type WaterHardnessCalculationResult = {
  waterHardnessIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: WaterHardnessStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): WaterHardnessStatus {
  const { excellent, healthy, attention, warning, critical } = WATER_HARDNESS_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateWaterHardness(variables: WaterHardnessVariables): WaterHardnessCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - variables.outletHardness.value * 8, 1);
  const { healthy } = WATER_HARDNESS_THRESHOLDS;
  const deviationFromTarget = round(metric - 92, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    waterHardnessIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "WHI = 100 - outlet hardness deviation = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: WATER_HARDNESS_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
