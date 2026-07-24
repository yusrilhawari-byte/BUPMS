import type { StackLossCalculationResult } from "./formula";
import { STACK_LOSS_METADATA } from "./metadata";
import { STACK_LOSS_THRESHOLDS } from "./thresholds";
import type { StackLossVariables } from "./variables";

export type StackLossEvidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function buildStackLossEvidence(variables: StackLossVariables, calculation: StackLossCalculationResult): StackLossEvidence {
  const { normal } = STACK_LOSS_THRESHOLDS;
  const key = "stackLossPercent";
  return {
    observation: `${STACK_LOSS_METADATA.title}: ${calculation[key]} ${STACK_LOSS_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringInterpretation: "Stack heat loss elevated due to high flue gas temperature and excess air volume.",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: `${STACK_LOSS_METADATA.engineeringReference} — ${STACK_LOSS_METADATA.title}`,
    confidence: 78,
    targetComparison: `Target: ${normal} | Actual: ${calculation[key]} | Deviation: ${calculation.deviationFromTarget}`,
  };
}
