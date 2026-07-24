import type { SteamDistributionCalculationResult } from "./formula";
import { STEAM_DISTRIBUTION_METADATA } from "./metadata";
import type { SteamDistributionVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SteamDistributionEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSteamDistributionEvidence(variables: SteamDistributionVariables, calculation: SteamDistributionCalculationResult): SteamDistributionEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${STEAM_DISTRIBUTION_METADATA.title}: ${calculation.distributionIndex} ${STEAM_DISTRIBUTION_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Steam distribution losses reduce effective energy delivery to process users.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${STEAM_DISTRIBUTION_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 88 | Actual: ${calculation.distributionIndex}`,
  };
}
