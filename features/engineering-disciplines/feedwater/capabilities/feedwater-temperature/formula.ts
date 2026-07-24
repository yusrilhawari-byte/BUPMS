import { FEEDWATER_TEMPERATURE_THRESHOLDS, type FeedwaterTemperatureStatus } from "./thresholds";
import type { FeedwaterTemperatureVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type FeedwaterTemperatureCalculationResult = {
  feedwaterTemperature: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: FeedwaterTemperatureStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): FeedwaterTemperatureStatus {
  const { excellent, healthy, attention, warning, critical } = FEEDWATER_TEMPERATURE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateFeedwaterTemperature(variables: FeedwaterTemperatureVariables): FeedwaterTemperatureCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(variables.feedwaterTemperature.value, 1);
  const { healthy } = FEEDWATER_TEMPERATURE_THRESHOLDS;
  const deviationFromTarget = round(metric - 110, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    feedwaterTemperature: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "FTI = economizer outlet feedwater temperature = " + metric + " °C. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: FEEDWATER_TEMPERATURE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
