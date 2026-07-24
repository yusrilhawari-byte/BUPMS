import { OVERALL_WATER_TREATMENT_THRESHOLDS, type OverallWaterTreatmentStatus } from "./thresholds";
import type { OverallWaterTreatmentVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type OverallWaterTreatmentCalculationResult = {
  overallWaterTreatmentIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: OverallWaterTreatmentStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): OverallWaterTreatmentStatus {
  const { excellent, healthy, attention, warning, critical } = OVERALL_WATER_TREATMENT_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateOverallWaterTreatment(variables: OverallWaterTreatmentVariables): OverallWaterTreatmentCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.treatedWaterQuality.value + variables.blowdownLoss.value + variables.deaeratorEffectiveness.value * 100) / 3, 1);
  const { healthy } = OVERALL_WATER_TREATMENT_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    overallWaterTreatmentIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "OWTI = weighted composite of all water treatment capabilities = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: OVERALL_WATER_TREATMENT_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
