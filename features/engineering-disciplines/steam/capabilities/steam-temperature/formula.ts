import { STEAM_TEMPERATURE_THRESHOLDS, type SteamTemperatureStatus } from "./thresholds";
import type { SteamTemperatureVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type SteamTemperatureCalculationResult = {
  temperatureStabilityIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: SteamTemperatureStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): SteamTemperatureStatus {
  const { excellent, healthy, attention, warning, critical } = STEAM_TEMPERATURE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateSteamTemperature(variables: SteamTemperatureVariables): SteamTemperatureCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - Math.abs(variables.steamTemperature.value - 400) * 0.15, 0);
  const { healthy } = STEAM_TEMPERATURE_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    temperatureStabilityIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "TSI = f(steam temperature vs design superheat) = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: STEAM_TEMPERATURE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
