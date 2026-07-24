import { buildSteamDemandEvidence } from "./evidence";
import { calculateSteamDemand } from "./formula";
import { STEAM_DEMAND_METADATA } from "./metadata";
import { buildSteamDemandRecommendation } from "./recommendation";
import { getValidationSummary, validateSteamDemandFormula } from "./validation";
import { STEAM_DEMAND_SIMULATION_INPUT, type SteamDemandVariables } from "./variables";

export type SteamDemandCapabilityResult = { metadata: typeof STEAM_DEMAND_METADATA; variables: SteamDemandVariables; calculation: ReturnType<typeof calculateSteamDemand>; evidence: ReturnType<typeof buildSteamDemandEvidence>; recommendation: ReturnType<typeof buildSteamDemandRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSteamDemandCapability(variables: SteamDemandVariables = STEAM_DEMAND_SIMULATION_INPUT): SteamDemandCapabilityResult {
  const calculation = calculateSteamDemand(variables);
  const evidence = buildSteamDemandEvidence(variables, calculation);
  const recommendation = buildSteamDemandRecommendation(calculation, evidence);
  return { metadata: STEAM_DEMAND_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { STEAM_DEMAND_METADATA } from "./metadata";
export { mapSteamDemandToDrawer } from "./map-to-drawer";
