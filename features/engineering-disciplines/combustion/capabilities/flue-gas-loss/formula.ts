import { FLUE_GAS_LOSS_THRESHOLDS, type FlueGasLossStatus } from "./thresholds";
import type { FlueGasLossVariables } from "./variables";

export type FlueGasLossCalculationResult = {
  flueGasLossPercent: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: FlueGasLossStatus; statusLabel: string;
};

function evaluateStatus(metric: number): FlueGasLossStatus {
  const { excellent, normal, warning, critical } = FLUE_GAS_LOSS_THRESHOLDS;
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateFlueGasLoss(variables: FlueGasLossVariables): FlueGasLossCalculationResult {
  const metric = round(((variables.stackTemperature.value - variables.ambientTemperature.value) / variables.stackTemperature.value) * 8.5 + variables.excessAir.value * 0.05, 1);
  const { normal, statusLabels } = FLUE_GAS_LOSS_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(metric > 0 ? (normal / metric) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    flueGasLossPercent: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "L_fg = f(T_stack, T_ambient, excess air, CO₂) = " + metric + " %.",
    status, statusLabel: statusLabels[status],
  };
}
