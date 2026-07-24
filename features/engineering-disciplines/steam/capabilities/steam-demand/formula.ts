import { STEAM_DEMAND_THRESHOLDS, type SteamDemandStatus } from "./thresholds";
import type { SteamDemandVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type SteamDemandCalculationResult = {
  demandMatchingIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: SteamDemandStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): SteamDemandStatus {
  const { excellent, healthy, attention, warning, critical } = STEAM_DEMAND_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateSteamDemand(variables: SteamDemandVariables): SteamDemandCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - Math.abs(variables.steamDemand.value - variables.steamProduction.value) / variables.steamProduction.value * 100, 0);
  const { healthy } = STEAM_DEMAND_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    demandMatchingIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "DMI = 100 - |demand - production| / production × 100 = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: STEAM_DEMAND_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
