import type { FeedwaterTemperatureCalculationResult } from "./formula";
import { FEEDWATER_TEMPERATURE_METADATA } from "./metadata";
import type { FeedwaterTemperatureVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type FeedwaterTemperatureEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildFeedwaterTemperatureEvidence(variables: FeedwaterTemperatureVariables, calculation: FeedwaterTemperatureCalculationResult): FeedwaterTemperatureEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${FEEDWATER_TEMPERATURE_METADATA.title}: ${calculation.feedwaterTemperature} ${FEEDWATER_TEMPERATURE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Feedwater temperature below target increases boiler fuel demand per ton of steam.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${FEEDWATER_TEMPERATURE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 110 | Actual: ${calculation.feedwaterTemperature}`,
  };
}
