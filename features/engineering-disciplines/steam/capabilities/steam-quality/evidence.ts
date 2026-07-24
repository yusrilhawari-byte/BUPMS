import type { SteamQualityCalculationResult } from "./formula";
import { STEAM_QUALITY_METADATA } from "./metadata";
import type { SteamQualityVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SteamQualityEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSteamQualityEvidence(variables: SteamQualityVariables, calculation: SteamQualityCalculationResult): SteamQualityEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${STEAM_QUALITY_METADATA.title}: ${calculation.steamQualityIndex} ${STEAM_QUALITY_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Low steam quality increases erosion risk and reduces usable heat content.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${STEAM_QUALITY_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 98 | Actual: ${calculation.steamQualityIndex}`,
  };
}
