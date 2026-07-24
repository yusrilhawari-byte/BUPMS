import { buildSteamHeaderEvidence } from "./evidence";
import { calculateSteamHeader } from "./formula";
import { STEAM_HEADER_METADATA } from "./metadata";
import { buildSteamHeaderRecommendation } from "./recommendation";
import { getValidationSummary, validateSteamHeaderFormula } from "./validation";
import { STEAM_HEADER_SIMULATION_INPUT, type SteamHeaderVariables } from "./variables";

export type SteamHeaderCapabilityResult = { metadata: typeof STEAM_HEADER_METADATA; variables: SteamHeaderVariables; calculation: ReturnType<typeof calculateSteamHeader>; evidence: ReturnType<typeof buildSteamHeaderEvidence>; recommendation: ReturnType<typeof buildSteamHeaderRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSteamHeaderCapability(variables: SteamHeaderVariables = STEAM_HEADER_SIMULATION_INPUT): SteamHeaderCapabilityResult {
  const calculation = calculateSteamHeader(variables);
  const evidence = buildSteamHeaderEvidence(variables, calculation);
  const recommendation = buildSteamHeaderRecommendation(calculation, evidence);
  return { metadata: STEAM_HEADER_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { STEAM_HEADER_METADATA } from "./metadata";
export { mapSteamHeaderToDrawer } from "./map-to-drawer";
