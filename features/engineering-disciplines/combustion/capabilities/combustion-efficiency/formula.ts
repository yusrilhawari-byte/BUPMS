import { COMBUSTION_EFFICIENCY_THRESHOLDS, type CombustionEfficiencyStatus } from "./thresholds";
import type { CombustionEfficiencyVariables } from "./variables";

export type CombustionEfficiencyCalculationResult = {
  combustionEfficiency: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: CombustionEfficiencyStatus; statusLabel: string;
};

function evaluateStatus(metric: number): CombustionEfficiencyStatus {
  const { excellent, normal, warning, critical } = COMBUSTION_EFFICIENCY_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateCombustionEfficiency(variables: CombustionEfficiencyVariables): CombustionEfficiencyCalculationResult {
  const metric = round((variables.usefulHeat.value / variables.fuelInput.value) * 100, 1);
  const { normal, statusLabels } = COMBUSTION_EFFICIENCY_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(normal > 0 ? (metric / normal) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    combustionEfficiency: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "η_comb = (Useful Heat / Fuel Input) × 100 = " + metric + " %.",
    status, statusLabel: statusLabels[status],
  };
}
