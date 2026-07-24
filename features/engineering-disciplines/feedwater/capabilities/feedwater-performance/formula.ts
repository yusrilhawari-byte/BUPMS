import { FEEDWATER_PERFORMANCE_THRESHOLDS, type FeedwaterPerformanceStatus } from "./thresholds";
import type { FeedwaterPerformanceVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type FeedwaterPerformanceCalculationResult = {
  performanceIndex: number;
  deviationFromTarget: number;
  performanceScore: number;
  calculationSummary: string;
  status: FeedwaterPerformanceStatus;
  statusLabel: string;
  variableCoverage: number;
  confidencePenalty: number;
};

function evaluateStatus(metric: number): FeedwaterPerformanceStatus {
  const { excellent, healthy, attention, warning, critical } = FEEDWATER_PERFORMANCE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateFeedwaterPerformance(variables: FeedwaterPerformanceVariables): FeedwaterPerformanceCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.feedwaterTemperature.value / 110) * 30 + (variables.condensateReturnFlow.value / variables.steamProduction.value) * 100 * 0.35 + variables.economizerEffectiveness.value * 0.35, 0);
  const { healthy } = FEEDWATER_PERFORMANCE_THRESHOLDS;
  const deviationFromTarget = round(metric - 88, 0);
  const scaledIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(scaledIndex - confidencePenalty * 0.1)));
  return {
    performanceIndex: metric,
    deviationFromTarget,
    performanceScore,
    calculationSummary: "FPI = weighted(thermal, pressure, pump, recovery) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: FEEDWATER_PERFORMANCE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
