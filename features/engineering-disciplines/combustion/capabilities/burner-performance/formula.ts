import { BURNER_PERFORMANCE_THRESHOLDS, type BurnerPerformanceStatus } from "./thresholds";
import type { BurnerPerformanceVariables } from "./variables";

export type BurnerPerformanceCalculationResult = {
  burnerPerformanceIndex: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: BurnerPerformanceStatus; statusLabel: string;
};

function evaluateStatus(metric: number): BurnerPerformanceStatus {
  const { excellent, normal, warning, critical } = BURNER_PERFORMANCE_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < normal) return "normal";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateBurnerPerformance(variables: BurnerPerformanceVariables): BurnerPerformanceCalculationResult {
  const metric = round((variables.flameStability.value * 0.35 + variables.ignitionReliability.value * 0.25 + (100 - variables.airFuelRatio.value * 2) * 0.25 + variables.turndownRatio.value * 5 * 0.15), 0);
  const { normal, statusLabels } = BURNER_PERFORMANCE_THRESHOLDS;
  const deviationFromTarget = round(metric - normal, 1);
  const performanceIndex = round(normal > 0 ? (metric / normal) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    burnerPerformanceIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "BPI = weighted(flame stability, turndown, ignition, air-fuel ratio) = " + metric + " index.",
    status, statusLabel: statusLabels[status],
  };
}
