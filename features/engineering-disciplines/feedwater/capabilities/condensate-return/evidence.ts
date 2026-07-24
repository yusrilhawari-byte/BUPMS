import type { CondensateReturnCalculationResult } from "./formula";
import { CONDENSATE_RETURN_METADATA } from "./metadata";
import type { CondensateReturnVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type CondensateReturnEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildCondensateReturnEvidence(variables: CondensateReturnVariables, calculation: CondensateReturnCalculationResult): CondensateReturnEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${CONDENSATE_RETURN_METADATA.title}: ${calculation.condensateRecoveryRatio} ${CONDENSATE_RETURN_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Low condensate return increases makeup water and fuel consumption.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${CONDENSATE_RETURN_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 85 | Actual: ${calculation.condensateRecoveryRatio}`,
  };
}
