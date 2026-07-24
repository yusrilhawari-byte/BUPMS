import type { MakeupWaterRatioCalculationResult } from "./formula";
import { MAKEUP_WATER_RATIO_METADATA } from "./metadata";
import type { MakeupWaterRatioVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type MakeupWaterRatioEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildMakeupWaterRatioEvidence(variables: MakeupWaterRatioVariables, calculation: MakeupWaterRatioCalculationResult): MakeupWaterRatioEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${MAKEUP_WATER_RATIO_METADATA.title}: ${calculation.makeupWaterRatio} ${MAKEUP_WATER_RATIO_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "High makeup water dependency indicates steam loss or condensate system degradation.",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${MAKEUP_WATER_RATIO_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 15 | Actual: ${calculation.makeupWaterRatio}`,
  };
}
