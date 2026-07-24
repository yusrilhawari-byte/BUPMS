import type { FeedwaterPressureCalculationResult } from "./formula";
import { FEEDWATER_PRESSURE_METADATA } from "./metadata";
import type { FeedwaterPressureVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type FeedwaterPressureEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildFeedwaterPressureEvidence(variables: FeedwaterPressureVariables, calculation: FeedwaterPressureCalculationResult): FeedwaterPressureEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${FEEDWATER_PRESSURE_METADATA.title}: ${calculation.pressureStabilityIndex} ${FEEDWATER_PRESSURE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Pressure instability indicates hydraulic control or pump delivery issues.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${FEEDWATER_PRESSURE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.pressureStabilityIndex}`,
  };
}
