import { FEEDWATER_PUMP_THRESHOLDS, type FeedwaterPumpStatus } from "./thresholds";
import type { FeedwaterPumpVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type FeedwaterPumpCalculationResult = {
  pumpPerformanceIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: FeedwaterPumpStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): FeedwaterPumpStatus {
  const { excellent, healthy, attention, warning, critical } = FEEDWATER_PUMP_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateFeedwaterPump(variables: FeedwaterPumpVariables): FeedwaterPumpCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.pumpFrequency.value / 50) * 40 + (100 - Math.abs(variables.pumpCurrent.value - 65)) * 0.4 + (variables.pumpDifferentialPressure.value / 4) * 20, 0);
  const { healthy } = FEEDWATER_PUMP_THRESHOLDS;
  const deviationFromTarget = round(metric - 88, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    pumpPerformanceIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "PPI = f(flow, head, current, frequency) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: FEEDWATER_PUMP_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
