import { STEAM_DISTRIBUTION_THRESHOLDS, type SteamDistributionStatus } from "./thresholds";
import type { SteamDistributionVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type SteamDistributionCalculationResult = {
  distributionIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: SteamDistributionStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): SteamDistributionStatus {
  const { excellent, healthy, attention, warning, critical } = STEAM_DISTRIBUTION_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateSteamDistribution(variables: SteamDistributionVariables): SteamDistributionCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - (variables.steamPressure.value - variables.steamHeaderPressure.value) * 25, 0);
  const { healthy } = STEAM_DISTRIBUTION_THRESHOLDS;
  const deviationFromTarget = round(metric - 88, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    distributionIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "SDI = 100 - (boiler-header pressure drop × factor) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: STEAM_DISTRIBUTION_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
