import { STEAM_QUALITY_THRESHOLDS, type SteamQualityStatus } from "./thresholds";
import type { SteamQualityVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type SteamQualityCalculationResult = {
  steamQualityIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: SteamQualityStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): SteamQualityStatus {
  const { excellent, healthy, attention, warning, critical } = STEAM_QUALITY_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateSteamQuality(variables: SteamQualityVariables): SteamQualityCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(variables.steamDrynessFraction.value * 100, 1);
  const { healthy } = STEAM_QUALITY_THRESHOLDS;
  const deviationFromTarget = round(metric - 98, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    steamQualityIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "SQI = steam dryness fraction × 100 = " + metric + " %. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: STEAM_QUALITY_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
