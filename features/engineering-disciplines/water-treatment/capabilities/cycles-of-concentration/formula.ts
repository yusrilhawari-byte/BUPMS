import { CYCLES_OF_CONCENTRATION_THRESHOLDS, type CyclesOfConcentrationStatus } from "./thresholds";
import type { CyclesOfConcentrationVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type CyclesOfConcentrationCalculationResult = {
  cyclesIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: CyclesOfConcentrationStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): CyclesOfConcentrationStatus {
  const { excellent, healthy, attention, warning, critical } = CYCLES_OF_CONCENTRATION_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateCyclesOfConcentration(variables: CyclesOfConcentrationVariables): CyclesOfConcentrationCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(variables.cyclesOfConcentration.value * 12 + (100 - variables.makeupWaterRatio.value) * 0.15, 1);
  const { healthy } = CYCLES_OF_CONCENTRATION_THRESHOLDS;
  const deviationFromTarget = round(metric - 88, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    cyclesIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "COCI = cycles ratio × efficiency factor = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: CYCLES_OF_CONCENTRATION_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
