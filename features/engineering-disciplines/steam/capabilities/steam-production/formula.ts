import { STEAM_PRODUCTION_THRESHOLDS, type SteamProductionStatus } from "./thresholds";
import type { SteamProductionVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type SteamProductionCalculationResult = {
  steamProductionIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: SteamProductionStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): SteamProductionStatus {
  const { excellent, healthy, attention, warning, critical } = STEAM_PRODUCTION_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateSteamProduction(variables: SteamProductionVariables): SteamProductionCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.steamProduction.value / 45) * 100 * (variables.boilerLoad.value / 100), 0);
  const { healthy } = STEAM_PRODUCTION_THRESHOLDS;
  const deviationFromTarget = round(metric - 95, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    steamProductionIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "SPI = (steam production / design capacity) × load factor = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: STEAM_PRODUCTION_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
