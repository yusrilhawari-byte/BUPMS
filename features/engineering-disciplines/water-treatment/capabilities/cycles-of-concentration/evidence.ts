import type { CyclesOfConcentrationCalculationResult } from "./formula";
import { CYCLES_OF_CONCENTRATION_METADATA } from "./metadata";
import type { CyclesOfConcentrationVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type CyclesOfConcentrationEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildCyclesOfConcentrationEvidence(variables: CyclesOfConcentrationVariables, calculation: CyclesOfConcentrationCalculationResult): CyclesOfConcentrationEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${CYCLES_OF_CONCENTRATION_METADATA.title}: ${calculation.cyclesIndex} ${CYCLES_OF_CONCENTRATION_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Low cycles of concentration increase makeup water demand and chemical consumption.",
    possibleRootCause: "Excessive blowdown, steam leaks, or poor condensate recovery.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Reduce blowdown losses and improve condensate return.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${CYCLES_OF_CONCENTRATION_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 88 | Actual: ${calculation.cyclesIndex}`,
  };
}
