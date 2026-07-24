import { CHEMICAL_DOSING_THRESHOLDS, type ChemicalDosingStatus } from "./thresholds";
import type { ChemicalDosingVariables } from "./variables";
import { countAvailableVariables } from "./variables";

export type ChemicalDosingCalculationResult = {
  chemicalDosingIndex: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: ChemicalDosingStatus; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): ChemicalDosingStatus {
  const { excellent, healthy, attention, warning, critical } = CHEMICAL_DOSING_THRESHOLDS;
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculateChemicalDosing(variables: ChemicalDosingVariables): ChemicalDosingCalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(100 - (Math.abs(variables.oxygenScavengerDose.value - 100) + Math.abs(variables.phosphateDose.value - 100) + Math.abs(variables.sulfiteDose.value - 100)) / 6, 1);
  const { healthy } = CHEMICAL_DOSING_THRESHOLDS;
  const deviationFromTarget = round(metric - 88, 1);
  const performanceIndex = round(healthy > 0 ? (metric / healthy) * 100 : 0, 1);
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    chemicalDosingIndex: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "CDI = dosing consistency across scavenger, phosphate, alkalinity = " + metric + " index. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: CHEMICAL_DOSING_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
