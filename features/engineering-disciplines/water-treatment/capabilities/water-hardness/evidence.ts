import type { WaterHardnessCalculationResult } from "./formula";
import { WATER_HARDNESS_METADATA } from "./metadata";
import type { WaterHardnessVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type WaterHardnessEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildWaterHardnessEvidence(variables: WaterHardnessVariables, calculation: WaterHardnessCalculationResult): WaterHardnessEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${WATER_HARDNESS_METADATA.title}: ${calculation.waterHardnessIndex} ${WATER_HARDNESS_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Elevated outlet hardness indicates softener breakthrough or inadequate treatment.",
    possibleRootCause: "Resin exhausted, bypass open, or hardness analyzer drift.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Verify outlet hardness and regenerate softener if breakthrough confirmed.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${WATER_HARDNESS_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 92 | Actual: ${calculation.waterHardnessIndex}`,
  };
}
