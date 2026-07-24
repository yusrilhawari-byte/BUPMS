import type { OverallWaterTreatmentCalculationResult } from "./formula";
import { OVERALL_WATER_TREATMENT_METADATA } from "./metadata";
import type { OverallWaterTreatmentVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type OverallWaterTreatmentEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildOverallWaterTreatmentEvidence(variables: OverallWaterTreatmentVariables, calculation: OverallWaterTreatmentCalculationResult): OverallWaterTreatmentEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${OVERALL_WATER_TREATMENT_METADATA.title}: ${calculation.overallWaterTreatmentIndex} ${OVERALL_WATER_TREATMENT_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Aggregate water treatment health across softening, chemistry, blowdown, and deaeration.",
    possibleRootCause: "Multiple water treatment subsystems below engineering targets.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Review water treatment evidence package and prioritize highest-risk capability.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${OVERALL_WATER_TREATMENT_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.overallWaterTreatmentIndex}`,
  };
}
