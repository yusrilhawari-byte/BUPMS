import type { ExcessAirCalculationResult } from "./formula";
import { EXCESS_AIR_METADATA } from "./metadata";
import { EXCESS_AIR_THRESHOLDS } from "./thresholds";
import type { ExcessAirVariables } from "./variables";

export type ExcessAirEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildExcessAirEvidence(variables: ExcessAirVariables, calculation: ExcessAirCalculationResult): ExcessAirEvidence {
  const { normal } = EXCESS_AIR_THRESHOLDS;
  const key = "excessAirPercent";
  return {
    observation: `${EXCESS_AIR_METADATA.title}: ${calculation[key]} ${EXCESS_AIR_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "Elevated excess air increases flue gas mass flow and stack heat loss without proportional steam gain.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${EXCESS_AIR_METADATA.engineeringReference} — ${EXCESS_AIR_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
