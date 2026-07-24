import { buildFeedwaterPerformanceEvidence } from "./evidence";
import { calculateFeedwaterPerformance } from "./formula";
import { FEEDWATER_PERFORMANCE_METADATA } from "./metadata";
import { buildFeedwaterPerformanceRecommendation } from "./recommendation";
import { getValidationSummary, validateFeedwaterPerformanceFormula } from "./validation";
import { FEEDWATER_PERFORMANCE_SIMULATION_INPUT, type FeedwaterPerformanceVariables } from "./variables";

export type FeedwaterPerformanceCapabilityResult = { metadata: typeof FEEDWATER_PERFORMANCE_METADATA; variables: FeedwaterPerformanceVariables; calculation: ReturnType<typeof calculateFeedwaterPerformance>; evidence: ReturnType<typeof buildFeedwaterPerformanceEvidence>; recommendation: ReturnType<typeof buildFeedwaterPerformanceRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runFeedwaterPerformanceCapability(variables: FeedwaterPerformanceVariables = FEEDWATER_PERFORMANCE_SIMULATION_INPUT): FeedwaterPerformanceCapabilityResult {
  const calculation = calculateFeedwaterPerformance(variables);
  const evidence = buildFeedwaterPerformanceEvidence(variables, calculation);
  const recommendation = buildFeedwaterPerformanceRecommendation(calculation, evidence);
  return { metadata: FEEDWATER_PERFORMANCE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { FEEDWATER_PERFORMANCE_METADATA } from "./metadata";
export { mapFeedwaterPerformanceToDrawer } from "./map-to-drawer";
