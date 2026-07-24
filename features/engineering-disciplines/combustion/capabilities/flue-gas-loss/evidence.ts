import type { FlueGasLossCalculationResult } from "./formula";
import { FLUE_GAS_LOSS_METADATA } from "./metadata";
import { FLUE_GAS_LOSS_THRESHOLDS } from "./thresholds";
import type { FlueGasLossVariables } from "./variables";

export type FlueGasLossEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildFlueGasLossEvidence(variables: FlueGasLossVariables, calculation: FlueGasLossCalculationResult): FlueGasLossEvidence {
  const { normal } = FLUE_GAS_LOSS_THRESHOLDS;
  const key = "flueGasLossPercent";
  return {
    observation: `${FLUE_GAS_LOSS_METADATA.title}: ${calculation[key]} ${FLUE_GAS_LOSS_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "Flue gas loss above target confirms heat exiting via stack rather than transferred to steam.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${FLUE_GAS_LOSS_METADATA.engineeringReference} — ${FLUE_GAS_LOSS_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
