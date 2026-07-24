import { RESIN_HEALTH_THRESHOLDS, type ResinHealthStatus } from "./thresholds";
import type { ResinHealthVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type ResinHealthCalculationResult = {
  resinHealthIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: ResinHealthStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): ResinHealthStatus {
  const { excellent, healthy, attention, warning, critical } = RESIN_HEALTH_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateResinHealth(variables: ResinHealthVariables): ResinHealthCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - variables.resinExhaustion.value * 0.35 - variables.resinFouling.value * 0.45, 1);
  const { healthy } = RESIN_HEALTH_THRESHOLDS;
  const deviationFromTarget = round(metric - 88, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    resinHealthIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "RHI = 100 - exhaustion - fouling penalty = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: RESIN_HEALTH_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
