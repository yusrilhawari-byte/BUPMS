import { FLASH_TANK_PERFORMANCE_THRESHOLDS, type FlashTankPerformanceStatus } from "./thresholds";
import type { FlashTankPerformanceVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type FlashTankPerformanceCalculationResult = {
  flashRecoveryIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: FlashTankPerformanceStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): FlashTankPerformanceStatus {
  const { excellent, healthy, attention, warning, critical } = FLASH_TANK_PERFORMANCE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateFlashTankPerformance(variables: FlashTankPerformanceVariables): FlashTankPerformanceCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.flashSteamRecovery.value / 3.5) * 100, 0);
  const { healthy } = FLASH_TANK_PERFORMANCE_THRESHOLDS;
  const deviationFromTarget = round(metric - 85, 0);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    flashRecoveryIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "FTRI = flash steam recovery / theoretical recovery × 100 = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: FLASH_TANK_PERFORMANCE_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
