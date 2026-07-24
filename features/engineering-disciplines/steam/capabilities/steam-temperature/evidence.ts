import type { SteamTemperatureCalculationResult } from "./formula";
import { STEAM_TEMPERATURE_METADATA } from "./metadata";
import type { SteamTemperatureVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type SteamTemperatureEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildSteamTemperatureEvidence(variables: SteamTemperatureVariables, calculation: SteamTemperatureCalculationResult): SteamTemperatureEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${STEAM_TEMPERATURE_METADATA.title}: ${calculation.temperatureStabilityIndex} ${STEAM_TEMPERATURE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Low steam temperature increases moisture carryover and reduces effective energy delivery.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${STEAM_TEMPERATURE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.temperatureStabilityIndex}`,
  };
}
