import { buildFeedwaterPumpEvidence } from "./evidence";
import { calculateFeedwaterPump } from "./formula";
import { FEEDWATER_PUMP_METADATA } from "./metadata";
import { buildFeedwaterPumpRecommendation } from "./recommendation";
import { getValidationSummary, validateFeedwaterPumpFormula } from "./validation";
import { FEEDWATER_PUMP_SIMULATION_INPUT, type FeedwaterPumpVariables } from "./variables";

export type FeedwaterPumpCapabilityResult = { metadata: typeof FEEDWATER_PUMP_METADATA; variables: FeedwaterPumpVariables; calculation: ReturnType<typeof calculateFeedwaterPump>; evidence: ReturnType<typeof buildFeedwaterPumpEvidence>; recommendation: ReturnType<typeof buildFeedwaterPumpRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runFeedwaterPumpCapability(variables: FeedwaterPumpVariables = FEEDWATER_PUMP_SIMULATION_INPUT): FeedwaterPumpCapabilityResult {
  const calculation = calculateFeedwaterPump(variables);
  const evidence = buildFeedwaterPumpEvidence(variables, calculation);
  const recommendation = buildFeedwaterPumpRecommendation(calculation, evidence);
  return { metadata: FEEDWATER_PUMP_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { FEEDWATER_PUMP_METADATA } from "./metadata";
export { mapFeedwaterPumpToDrawer } from "./map-to-drawer";
