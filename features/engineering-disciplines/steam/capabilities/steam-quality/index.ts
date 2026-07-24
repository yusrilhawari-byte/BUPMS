import { buildSteamQualityEvidence } from "./evidence";
import { calculateSteamQuality } from "./formula";
import { STEAM_QUALITY_METADATA } from "./metadata";
import { buildSteamQualityRecommendation } from "./recommendation";
import { getValidationSummary, validateSteamQualityFormula } from "./validation";
import { STEAM_QUALITY_SIMULATION_INPUT, type SteamQualityVariables } from "./variables";

export type SteamQualityCapabilityResult = { metadata: typeof STEAM_QUALITY_METADATA; variables: SteamQualityVariables; calculation: ReturnType<typeof calculateSteamQuality>; evidence: ReturnType<typeof buildSteamQualityEvidence>; recommendation: ReturnType<typeof buildSteamQualityRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSteamQualityCapability(variables: SteamQualityVariables = STEAM_QUALITY_SIMULATION_INPUT): SteamQualityCapabilityResult {
  const calculation = calculateSteamQuality(variables);
  const evidence = buildSteamQualityEvidence(variables, calculation);
  const recommendation = buildSteamQualityRecommendation(calculation, evidence);
  return { metadata: STEAM_QUALITY_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { STEAM_QUALITY_METADATA } from "./metadata";
export { mapSteamQualityToDrawer } from "./map-to-drawer";
