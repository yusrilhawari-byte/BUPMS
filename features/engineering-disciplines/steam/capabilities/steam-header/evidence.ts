import type { SteamHeaderCalculationResult } from "./formula";
import { STEAM_HEADER_METADATA } from "./metadata";
import type { SteamHeaderVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SteamHeaderEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSteamHeaderEvidence(variables: SteamHeaderVariables, calculation: SteamHeaderCalculationResult): SteamHeaderEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${STEAM_HEADER_METADATA.title}: ${calculation.headerPerformanceIndex} ${STEAM_HEADER_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Low header pressure indicates distribution losses between boiler and plant header.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${STEAM_HEADER_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.headerPerformanceIndex}`,
  };
}
