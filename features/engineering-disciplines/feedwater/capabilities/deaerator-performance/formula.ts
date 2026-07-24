import { DEAERATOR_PERFORMANCE_THRESHOLDS, type DeaeratorPerformanceStatus } from "./thresholds";
import type { DeaeratorPerformanceVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type DeaeratorPerformanceCalculationResult = {
  deaeratorPerformanceIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: DeaeratorPerformanceStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): DeaeratorPerformanceStatus {
  const { excellent, healthy, attention, warning, critical } = DEAERATOR_PERFORMANCE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateDeaeratorPerformance(variables: DeaeratorPerformanceVariables): DeaeratorPerformanceCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.deaeratorTemperature.value / 150) * 50 + variables.deaeratorPressure.value * 10 + (variables.feedwaterTankLevel.value / 100) * 20, 0);
  const { healthy } = DEAERATOR_PERFORMANCE_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    deaeratorPerformanceIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "DPI = f(temperature, pressure, oxygen removal) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: DEAERATOR_PERFORMANCE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
