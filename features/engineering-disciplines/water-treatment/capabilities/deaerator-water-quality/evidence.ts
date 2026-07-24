import type { DeaeratorWaterQualityCalculationResult } from "./formula";
import { DEAERATOR_WATER_QUALITY_METADATA } from "./metadata";
import type { DeaeratorWaterQualityVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type DeaeratorWaterQualityEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildDeaeratorWaterQualityEvidence(variables: DeaeratorWaterQualityVariables, calculation: DeaeratorWaterQualityCalculationResult): DeaeratorWaterQualityEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${DEAERATOR_WATER_QUALITY_METADATA.title}: ${calculation.deaeratorWaterQualityIndex} ${DEAERATOR_WATER_QUALITY_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "High dissolved oxygen after deaeration increases corrosion and chemical demand.",
    possibleRootCause: "Deaerator tray damage, steam supply issue, or oxygen ingress.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Inspect deaerator trays and verify deaerator steam supply.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${DEAERATOR_WATER_QUALITY_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.deaeratorWaterQualityIndex}`,
  };
}
