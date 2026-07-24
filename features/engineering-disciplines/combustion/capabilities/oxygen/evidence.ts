import type { OxygenCalculationResult } from "./formula";
import { OXYGEN_METADATA } from "./metadata";
import { OXYGEN_THRESHOLDS } from "./thresholds";
import type { OxygenVariables } from "./variables";

export type OxygenEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildOxygenEvidence(variables: OxygenVariables, calculation: OxygenCalculationResult): OxygenEvidence {
  const { normal } = OXYGEN_THRESHOLDS;
  const key = "o2Percent";
  return {
    observation: `${OXYGEN_METADATA.title}: ${calculation[key]} ${OXYGEN_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "O₂ above setpoint confirms excess combustion air contributing to efficiency loss.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${OXYGEN_METADATA.engineeringReference} — ${OXYGEN_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
