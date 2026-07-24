import type { FeedwaterPerformanceCalculationResult } from "./formula";
import { FEEDWATER_PERFORMANCE_METADATA } from "./metadata";
import type { FeedwaterPerformanceVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type FeedwaterPerformanceEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildFeedwaterPerformanceEvidence(variables: FeedwaterPerformanceVariables, calculation: FeedwaterPerformanceCalculationResult): FeedwaterPerformanceEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${FEEDWATER_PERFORMANCE_METADATA.title}: ${calculation.performanceIndex} ${FEEDWATER_PERFORMANCE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Composite feedwater system performance below target indicates system-wide delivery or recovery degradation.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${FEEDWATER_PERFORMANCE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 88 | Actual: ${calculation.performanceIndex}`,
  };
}
