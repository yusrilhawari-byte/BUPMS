import type { CarbonMonoxideCalculationResult } from "./formula";
import { CARBON_MONOXIDE_METADATA } from "./metadata";
import { CARBON_MONOXIDE_THRESHOLDS } from "./thresholds";
import type { CarbonMonoxideVariables } from "./variables";

export type CarbonMonoxideEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildCarbonMonoxideEvidence(variables: CarbonMonoxideVariables, calculation: CarbonMonoxideCalculationResult): CarbonMonoxideEvidence {
  const { normal } = CARBON_MONOXIDE_THRESHOLDS;
  const key = "coPpm";
  return {
    observation: `${CARBON_MONOXIDE_METADATA.title}: ${calculation[key]} ${CARBON_MONOXIDE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "Elevated CO indicates incomplete combustion or localized flame impingement requiring burner inspection.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${CARBON_MONOXIDE_METADATA.engineeringReference} — ${CARBON_MONOXIDE_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
