import { CONDUCTIVITY_MANAGEMENT_THRESHOLDS, type ConductivityManagementStatus } from "./thresholds";
import type { ConductivityManagementVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type ConductivityManagementCalculationResult = {
  conductivityManagementIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: ConductivityManagementStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): ConductivityManagementStatus {
  const { excellent, healthy, attention, warning, critical } = CONDUCTIVITY_MANAGEMENT_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateConductivityManagement(variables: ConductivityManagementVariables): ConductivityManagementCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - Math.abs(variables.boilerConductivity.value - variables.targetConductivity.value) / 45, 1);
  const { healthy } = CONDUCTIVITY_MANAGEMENT_THRESHOLDS;
  const deviationFromTarget = round(metric - 90, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    conductivityManagementIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "CMI = 100 - conductivity deviation from target = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: CONDUCTIVITY_MANAGEMENT_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
