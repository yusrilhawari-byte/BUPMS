import type { SteamPressureCalculationResult } from "./formula";
import { STEAM_PRESSURE_METADATA } from "./metadata";
import type { SteamPressureVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SteamPressureEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSteamPressureEvidence(variables: SteamPressureVariables, calculation: SteamPressureCalculationResult): SteamPressureEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${STEAM_PRESSURE_METADATA.title}: ${calculation.pressureStabilityIndex} ${STEAM_PRESSURE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Steam pressure instability affects downstream process control and energy delivery.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${STEAM_PRESSURE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.pressureStabilityIndex}`,
  };
}
