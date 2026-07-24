import { PH_MANAGEMENT_THRESHOLDS, type PhManagementStatus } from "./thresholds";
import type { PhManagementVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type PhManagementCalculationResult = {
  phManagementIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: PhManagementStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): PhManagementStatus {
  const { excellent, healthy, attention, warning, critical } = PH_MANAGEMENT_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculatePhManagement(variables: PhManagementVariables): PhManagementCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - Math.abs(variables.feedwaterPh.value - 8.5) * 22, 1);
  const { healthy } = PH_MANAGEMENT_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    phManagementIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "pHI = 100 - feedwater pH deviation from operating window = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: PH_MANAGEMENT_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
