import type { SteamDemandCalculationResult } from "./formula";
import { STEAM_DEMAND_METADATA } from "./metadata";
import type { SteamDemandVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SteamDemandEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSteamDemandEvidence(variables: SteamDemandVariables, calculation: SteamDemandCalculationResult): SteamDemandEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${STEAM_DEMAND_METADATA.title}: ${calculation.demandMatchingIndex} ${STEAM_DEMAND_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Demand exceeding production indicates steam capacity limitation or load imbalance.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${STEAM_DEMAND_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.demandMatchingIndex}`,
  };
}
