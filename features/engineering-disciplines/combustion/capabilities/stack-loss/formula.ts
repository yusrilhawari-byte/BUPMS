import { STACK_LOSS_THRESHOLDS, type StackLossStatus } from "./thresholds";
import type { StackLossVariables } from "./variables";

export type StackLossCalculationResult = {
  stackLossPercent: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: StackLossStatus; statusLabel: string;
};

function evaluateStatus(metric: number): StackLossStatus {
  const { excellent, normal, warning, critical } = STACK_LOSS_THRESHOLDS;
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateStackLoss(variables: StackLossVariables): StackLossCalculationResult {
  const metric = round(((variables.stackTemperature.value - variables.ambientTemperature.value) * variables.flueGasFlow.value * 1.005) / variables.fuelInput.value * 100, 1);
  const { normal, statusLabels } = STACK_LOSS_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(metric > 0 ? (normal / metric) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    stackLossPercent: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "L_stack = (ṁ_fg × Cp × ΔT) / Q_fuel × 100 = " + metric + " %.",
    status, statusLabel: statusLabels[status],
  };
}
