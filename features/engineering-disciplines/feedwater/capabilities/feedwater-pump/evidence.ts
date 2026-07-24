import type { FeedwaterPumpCalculationResult } from "./formula";
import { FEEDWATER_PUMP_METADATA } from "./metadata";
import type { FeedwaterPumpVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type FeedwaterPumpEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildFeedwaterPumpEvidence(variables: FeedwaterPumpVariables, calculation: FeedwaterPumpCalculationResult): FeedwaterPumpEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${FEEDWATER_PUMP_METADATA.title}: ${calculation.pumpPerformanceIndex} ${FEEDWATER_PUMP_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Pump performance below target suggests fouling, cavitation, or control instability.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${FEEDWATER_PUMP_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 88 | Actual: ${calculation.pumpPerformanceIndex}`,
  };
}
