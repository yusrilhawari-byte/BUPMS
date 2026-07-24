import { buildFeedwaterPressureEvidence } from "./evidence";
import { calculateFeedwaterPressure } from "./formula";
import { FEEDWATER_PRESSURE_METADATA } from "./metadata";
import { buildFeedwaterPressureRecommendation } from "./recommendation";
import { getValidationSummary, validateFeedwaterPressureFormula } from "./validation";
import { FEEDWATER_PRESSURE_SIMULATION_INPUT, type FeedwaterPressureVariables } from "./variables";

export type FeedwaterPressureCapabilityResult = { metadata: typeof FEEDWATER_PRESSURE_METADATA; variables: FeedwaterPressureVariables; calculation: ReturnType<typeof calculateFeedwaterPressure>; evidence: ReturnType<typeof buildFeedwaterPressureEvidence>; recommendation: ReturnType<typeof buildFeedwaterPressureRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runFeedwaterPressureCapability(variables: FeedwaterPressureVariables = FEEDWATER_PRESSURE_SIMULATION_INPUT): FeedwaterPressureCapabilityResult {
  const calculation = calculateFeedwaterPressure(variables);
  const evidence = buildFeedwaterPressureEvidence(variables, calculation);
  const recommendation = buildFeedwaterPressureRecommendation(calculation, evidence);
  return { metadata: FEEDWATER_PRESSURE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { FEEDWATER_PRESSURE_METADATA } from "./metadata";
export { mapFeedwaterPressureToDrawer } from "./map-to-drawer";
