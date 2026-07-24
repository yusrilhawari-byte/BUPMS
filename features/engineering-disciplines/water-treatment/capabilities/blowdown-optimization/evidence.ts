import type { BlowdownOptimizationCalculationResult } from "./formula";
import { BLOWDOWN_OPTIMIZATION_METADATA } from "./metadata";
import type { BlowdownOptimizationVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type BlowdownOptimizationEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildBlowdownOptimizationEvidence(variables: BlowdownOptimizationVariables, calculation: BlowdownOptimizationCalculationResult): BlowdownOptimizationEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${BLOWDOWN_OPTIMIZATION_METADATA.title}: ${calculation.blowdownOptimizationIndex} ${BLOWDOWN_OPTIMIZATION_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Excessive blowdown wastes energy and water; insufficient blowdown elevates conductivity.",
    possibleRootCause: "Manual blowdown practice, stuck blowdown valve, or conductivity mismatch.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Optimize continuous blowdown to conductivity target.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${BLOWDOWN_OPTIMIZATION_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 88 | Actual: ${calculation.blowdownOptimizationIndex}`,
  };
}
