import { CONDENSATE_RETURN_THRESHOLDS, type CondensateReturnStatus } from "./thresholds";
import type { CondensateReturnVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type CondensateReturnCalculationResult = {
  condensateRecoveryRatio: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: CondensateReturnStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): CondensateReturnStatus {
  const { excellent, healthy, attention, warning, critical } = CONDENSATE_RETURN_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateCondensateReturn(variables: CondensateReturnVariables): CondensateReturnCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round((variables.condensateReturnFlow.value / variables.steamProduction.value) * 100, 1);
  const { healthy } = CONDENSATE_RETURN_THRESHOLDS;
  const deviationFromTarget = round(metric - 85, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    condensateRecoveryRatio: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "CRR = condensate return / steam production × 100 = " + metric + " %. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: CONDENSATE_RETURN_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
