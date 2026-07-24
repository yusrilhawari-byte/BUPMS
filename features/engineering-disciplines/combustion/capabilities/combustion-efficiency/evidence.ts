import type { CombustionEfficiencyCalculationResult } from "./formula";
import { COMBUSTION_EFFICIENCY_METADATA } from "./metadata";
import { COMBUSTION_EFFICIENCY_THRESHOLDS } from "./thresholds";
import type { CombustionEfficiencyVariables } from "./variables";

export type CombustionEfficiencyEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildCombustionEfficiencyEvidence(variables: CombustionEfficiencyVariables, calculation: CombustionEfficiencyCalculationResult): CombustionEfficiencyEvidence {
  const { normal } = COMBUSTION_EFFICIENCY_THRESHOLDS;
  const key = "combustionEfficiency";
  return {
    observation: `${COMBUSTION_EFFICIENCY_METADATA.title}: ${calculation[key]} ${COMBUSTION_EFFICIENCY_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "Combustion efficiency below target indicates fuel energy not fully converted to useful heat.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${COMBUSTION_EFFICIENCY_METADATA.engineeringReference} — ${COMBUSTION_EFFICIENCY_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
