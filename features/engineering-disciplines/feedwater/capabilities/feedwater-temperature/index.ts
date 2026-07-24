import { buildFeedwaterTemperatureEvidence } from "./evidence";
import { calculateFeedwaterTemperature } from "./formula";
import { FEEDWATER_TEMPERATURE_METADATA } from "./metadata";
import { buildFeedwaterTemperatureRecommendation } from "./recommendation";
import { getValidationSummary, validateFeedwaterTemperatureFormula } from "./validation";
import { FEEDWATER_TEMPERATURE_SIMULATION_INPUT, type FeedwaterTemperatureVariables } from "./variables";

export type FeedwaterTemperatureCapabilityResult = { metadata: typeof FEEDWATER_TEMPERATURE_METADATA; variables: FeedwaterTemperatureVariables; calculation: ReturnType<typeof calculateFeedwaterTemperature>; evidence: ReturnType<typeof buildFeedwaterTemperatureEvidence>; recommendation: ReturnType<typeof buildFeedwaterTemperatureRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runFeedwaterTemperatureCapability(variables: FeedwaterTemperatureVariables = FEEDWATER_TEMPERATURE_SIMULATION_INPUT): FeedwaterTemperatureCapabilityResult {
  const calculation = calculateFeedwaterTemperature(variables);
  const evidence = buildFeedwaterTemperatureEvidence(variables, calculation);
  const recommendation = buildFeedwaterTemperatureRecommendation(calculation, evidence);
  return { metadata: FEEDWATER_TEMPERATURE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { FEEDWATER_TEMPERATURE_METADATA } from "./metadata";
export { mapFeedwaterTemperatureToDrawer } from "./map-to-drawer";
