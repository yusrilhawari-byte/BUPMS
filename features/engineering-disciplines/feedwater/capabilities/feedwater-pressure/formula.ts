import { FEEDWATER_PRESSURE_THRESHOLDS, type FeedwaterPressureStatus } from "./thresholds";
import type { FeedwaterPressureVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type FeedwaterPressureCalculationResult = {
  pressureStabilityIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: FeedwaterPressureStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): FeedwaterPressureStatus {
  const { excellent, healthy, attention, warning, critical } = FEEDWATER_PRESSURE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateFeedwaterPressure(variables: FeedwaterPressureVariables): FeedwaterPressureCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - Math.abs(variables.feedwaterPressure.value - 12.5) * 8, 0);
  const { healthy } = FEEDWATER_PRESSURE_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    pressureStabilityIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "PSI = 100 - pressure deviation coefficient = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: FEEDWATER_PRESSURE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
