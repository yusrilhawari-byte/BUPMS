import { buildSteamTemperatureEvidence } from "./evidence";
import { calculateSteamTemperature } from "./formula";
import { STEAM_TEMPERATURE_METADATA } from "./metadata";
import { buildSteamTemperatureRecommendation } from "./recommendation";
import { getValidationSummary, validateSteamTemperatureFormula } from "./validation";
import { STEAM_TEMPERATURE_SIMULATION_INPUT, type SteamTemperatureVariables } from "./variables";

export type SteamTemperatureCapabilityResult = { metadata: typeof STEAM_TEMPERATURE_METADATA; variables: SteamTemperatureVariables; calculation: ReturnType<typeof calculateSteamTemperature>; evidence: ReturnType<typeof buildSteamTemperatureEvidence>; recommendation: ReturnType<typeof buildSteamTemperatureRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSteamTemperatureCapability(variables: SteamTemperatureVariables = STEAM_TEMPERATURE_SIMULATION_INPUT): SteamTemperatureCapabilityResult {
  const calculation = calculateSteamTemperature(variables);
  const evidence = buildSteamTemperatureEvidence(variables, calculation);
  const recommendation = buildSteamTemperatureRecommendation(calculation, evidence);
  return { metadata: STEAM_TEMPERATURE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { STEAM_TEMPERATURE_METADATA } from "./metadata";
export { mapSteamTemperatureToDrawer } from "./map-to-drawer";
