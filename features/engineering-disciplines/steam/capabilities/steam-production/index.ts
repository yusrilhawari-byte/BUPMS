import { buildSteamProductionEvidence } from "./evidence";
import { calculateSteamProduction } from "./formula";
import { STEAM_PRODUCTION_METADATA } from "./metadata";
import { buildSteamProductionRecommendation } from "./recommendation";
import { getValidationSummary, validateSteamProductionFormula } from "./validation";
import { STEAM_PRODUCTION_SIMULATION_INPUT, type SteamProductionVariables } from "./variables";

export type SteamProductionCapabilityResult = { metadata: typeof STEAM_PRODUCTION_METADATA; variables: SteamProductionVariables; calculation: ReturnType<typeof calculateSteamProduction>; evidence: ReturnType<typeof buildSteamProductionEvidence>; recommendation: ReturnType<typeof buildSteamProductionRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSteamProductionCapability(variables: SteamProductionVariables = STEAM_PRODUCTION_SIMULATION_INPUT): SteamProductionCapabilityResult {
  const calculation = calculateSteamProduction(variables);
  const evidence = buildSteamProductionEvidence(variables, calculation);
  const recommendation = buildSteamProductionRecommendation(calculation, evidence);
  return { metadata: STEAM_PRODUCTION_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { STEAM_PRODUCTION_METADATA } from "./metadata";
export { mapSteamProductionToDrawer } from "./map-to-drawer";
