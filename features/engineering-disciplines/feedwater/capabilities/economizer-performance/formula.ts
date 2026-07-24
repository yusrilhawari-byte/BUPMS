import { ECONOMIZER_PERFORMANCE_THRESHOLDS, type EconomizerPerformanceStatus } from "./thresholds";
import type { EconomizerPerformanceVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type EconomizerPerformanceCalculationResult = {
  economizerPerformanceIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: EconomizerPerformanceStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): EconomizerPerformanceStatus {
  const { excellent, healthy, attention, warning, critical } = ECONOMIZER_PERFORMANCE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateEconomizerPerformance(variables: EconomizerPerformanceVariables): EconomizerPerformanceCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(variables.economizerEffectiveness.value, 0);
  const { healthy } = ECONOMIZER_PERFORMANCE_THRESHOLDS;
  const deviationFromTarget = round(metric - 85, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    economizerPerformanceIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "EPI = f(inlet temp, outlet temp, effectiveness) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: ECONOMIZER_PERFORMANCE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
