import type { EconomizerPerformanceCalculationResult } from "./formula";
import { ECONOMIZER_PERFORMANCE_METADATA } from "./metadata";
import type { EconomizerPerformanceVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type EconomizerPerformanceEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildEconomizerPerformanceEvidence(variables: EconomizerPerformanceVariables, calculation: EconomizerPerformanceCalculationResult): EconomizerPerformanceEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${ECONOMIZER_PERFORMANCE_METADATA.title}: ${calculation.economizerPerformanceIndex} ${ECONOMIZER_PERFORMANCE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Economizer effectiveness below target confirms reduced feedwater heat recovery.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${ECONOMIZER_PERFORMANCE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 85 | Actual: ${calculation.economizerPerformanceIndex}`,
  };
}
