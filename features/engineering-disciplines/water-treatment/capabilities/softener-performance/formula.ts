import { SOFTENER_PERFORMANCE_THRESHOLDS, type SoftenerPerformanceStatus } from "./thresholds";
import type { SoftenerPerformanceVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type SoftenerPerformanceCalculationResult = {
  softenerPerformanceIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: SoftenerPerformanceStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): SoftenerPerformanceStatus {
  const { excellent, healthy, attention, warning, critical } = SOFTENER_PERFORMANCE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateSoftenerPerformance(variables: SoftenerPerformanceVariables): SoftenerPerformanceCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(variables.softenerCapacity.value * 0.35 + variables.regenerationEfficiency.value * 0.35 + variables.treatedWaterQuality.value * 0.3, 1);
  const { healthy } = SOFTENER_PERFORMANCE_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    softenerPerformanceIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "SPI = capacity × regeneration × treated water quality = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: SOFTENER_PERFORMANCE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
