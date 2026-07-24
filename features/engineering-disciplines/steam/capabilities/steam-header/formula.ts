import { STEAM_HEADER_THRESHOLDS, type SteamHeaderStatus } from "./thresholds";
import type { SteamHeaderVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type SteamHeaderCalculationResult = {
  headerPerformanceIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: SteamHeaderStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): SteamHeaderStatus {
  const { excellent, healthy, attention, warning, critical } = STEAM_HEADER_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateSteamHeader(variables: SteamHeaderVariables): SteamHeaderCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - Math.abs(variables.steamHeaderPressure.value - 18) * 15, 0);
  const { healthy } = STEAM_HEADER_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    headerPerformanceIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "HPI = f(header pressure, header temperature) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: STEAM_HEADER_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
