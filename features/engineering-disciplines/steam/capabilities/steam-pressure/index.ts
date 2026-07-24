import { buildSteamPressureEvidence } from "./evidence";
import { calculateSteamPressure } from "./formula";
import { STEAM_PRESSURE_METADATA } from "./metadata";
import { buildSteamPressureRecommendation } from "./recommendation";
import { getValidationSummary, validateSteamPressureFormula } from "./validation";
import { STEAM_PRESSURE_SIMULATION_INPUT, type SteamPressureVariables } from "./variables";

export type SteamPressureCapabilityResult = { metadata: typeof STEAM_PRESSURE_METADATA; variables: SteamPressureVariables; calculation: ReturnType<typeof calculateSteamPressure>; evidence: ReturnType<typeof buildSteamPressureEvidence>; recommendation: ReturnType<typeof buildSteamPressureRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSteamPressureCapability(variables: SteamPressureVariables = STEAM_PRESSURE_SIMULATION_INPUT): SteamPressureCapabilityResult {
  const calculation = calculateSteamPressure(variables);
  const evidence = buildSteamPressureEvidence(variables, calculation);
  const recommendation = buildSteamPressureRecommendation(calculation, evidence);
  return { metadata: STEAM_PRESSURE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { STEAM_PRESSURE_METADATA } from "./metadata";
export { mapSteamPressureToDrawer } from "./map-to-drawer";
