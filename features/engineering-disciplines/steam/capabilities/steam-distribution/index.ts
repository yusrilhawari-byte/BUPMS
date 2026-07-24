import { buildSteamDistributionEvidence } from "./evidence";
import { calculateSteamDistribution } from "./formula";
import { STEAM_DISTRIBUTION_METADATA } from "./metadata";
import { buildSteamDistributionRecommendation } from "./recommendation";
import { getValidationSummary, validateSteamDistributionFormula } from "./validation";
import { STEAM_DISTRIBUTION_SIMULATION_INPUT, type SteamDistributionVariables } from "./variables";

export type SteamDistributionCapabilityResult = { metadata: typeof STEAM_DISTRIBUTION_METADATA; variables: SteamDistributionVariables; calculation: ReturnType<typeof calculateSteamDistribution>; evidence: ReturnType<typeof buildSteamDistributionEvidence>; recommendation: ReturnType<typeof buildSteamDistributionRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSteamDistributionCapability(variables: SteamDistributionVariables = STEAM_DISTRIBUTION_SIMULATION_INPUT): SteamDistributionCapabilityResult {
  const calculation = calculateSteamDistribution(variables);
  const evidence = buildSteamDistributionEvidence(variables, calculation);
  const recommendation = buildSteamDistributionRecommendation(calculation, evidence);
  return { metadata: STEAM_DISTRIBUTION_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { STEAM_DISTRIBUTION_METADATA } from "./metadata";
export { mapSteamDistributionToDrawer } from "./map-to-drawer";
