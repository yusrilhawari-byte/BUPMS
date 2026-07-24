import { BLOWDOWN_OPTIMIZATION_THRESHOLDS, type BlowdownOptimizationStatus } from "./thresholds";
import type { BlowdownOptimizationVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type BlowdownOptimizationCalculationResult = {
  blowdownOptimizationIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: BlowdownOptimizationStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): BlowdownOptimizationStatus {
  const { excellent, healthy, attention, warning, critical } = BLOWDOWN_OPTIMIZATION_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateBlowdownOptimization(variables: BlowdownOptimizationVariables): BlowdownOptimizationCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(variables.blowdownLoss.value, 1);
  const { healthy } = BLOWDOWN_OPTIMIZATION_THRESHOLDS;
  const deviationFromTarget = round(metric - 88, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    blowdownOptimizationIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "BOI = f(blowdown rate vs conductivity target) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: BLOWDOWN_OPTIMIZATION_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
