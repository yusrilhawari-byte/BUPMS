import type { SteamProductionCalculationResult } from "./formula";
import { STEAM_PRODUCTION_METADATA } from "./metadata";
import type { SteamProductionVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SteamProductionEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSteamProductionEvidence(variables: SteamProductionVariables, calculation: SteamProductionCalculationResult): SteamProductionEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${STEAM_PRODUCTION_METADATA.title}: ${calculation.steamProductionIndex} ${STEAM_PRODUCTION_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Steam production below target at high boiler load indicates generation or capacity limitation.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${STEAM_PRODUCTION_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 95 | Actual: ${calculation.steamProductionIndex}`,
  };
}
