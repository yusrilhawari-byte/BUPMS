import type { CarbonDioxideCalculationResult } from "./formula";
import { CARBON_DIOXIDE_METADATA } from "./metadata";
import { CARBON_DIOXIDE_THRESHOLDS } from "./thresholds";
import type { CarbonDioxideVariables } from "./variables";

export type CarbonDioxideEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildCarbonDioxideEvidence(variables: CarbonDioxideVariables, calculation: CarbonDioxideCalculationResult): CarbonDioxideEvidence {
  const { normal } = CARBON_DIOXIDE_THRESHOLDS;
  const key = "co2Percent";
  return {
    observation: `${CARBON_DIOXIDE_METADATA.title}: ${calculation[key]} ${CARBON_DIOXIDE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "CO₂ below target with elevated O₂ indicates dilution from excess air rather than incomplete combustion.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${CARBON_DIOXIDE_METADATA.engineeringReference} — ${CARBON_DIOXIDE_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
