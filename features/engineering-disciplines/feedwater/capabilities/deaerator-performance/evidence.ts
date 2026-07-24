import type { DeaeratorPerformanceCalculationResult } from "./formula";
import { DEAERATOR_PERFORMANCE_METADATA } from "./metadata";
import type { DeaeratorPerformanceVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type DeaeratorPerformanceEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildDeaeratorPerformanceEvidence(variables: DeaeratorPerformanceVariables, calculation: DeaeratorPerformanceCalculationResult): DeaeratorPerformanceEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${DEAERATOR_PERFORMANCE_METADATA.title}: ${calculation.deaeratorPerformanceIndex} ${DEAERATOR_PERFORMANCE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Deaerator performance below target risks dissolved oxygen carryover to boiler.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${DEAERATOR_PERFORMANCE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.deaeratorPerformanceIndex}`,
  };
}
