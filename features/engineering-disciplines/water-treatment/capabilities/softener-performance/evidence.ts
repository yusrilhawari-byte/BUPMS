import type { SoftenerPerformanceCalculationResult } from "./formula";
import { SOFTENER_PERFORMANCE_METADATA } from "./metadata";
import type { SoftenerPerformanceVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SoftenerPerformanceEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSoftenerPerformanceEvidence(variables: SoftenerPerformanceVariables, calculation: SoftenerPerformanceCalculationResult): SoftenerPerformanceEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${SOFTENER_PERFORMANCE_METADATA.title}: ${calculation.softenerPerformanceIndex} ${SOFTENER_PERFORMANCE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Low softener service capacity or regeneration efficiency increases hardness breakthrough risk.",
    possibleRootCause: "Resin exhaustion, brine tank issue, or regeneration cycle fault.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Regenerate softener and verify brine draw cycle.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${SOFTENER_PERFORMANCE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.softenerPerformanceIndex}`,
  };
}
