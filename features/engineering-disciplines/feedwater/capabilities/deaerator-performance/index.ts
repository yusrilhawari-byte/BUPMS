import { buildDeaeratorPerformanceEvidence } from "./evidence";
import { calculateDeaeratorPerformance } from "./formula";
import { DEAERATOR_PERFORMANCE_METADATA } from "./metadata";
import { buildDeaeratorPerformanceRecommendation } from "./recommendation";
import { getValidationSummary, validateDeaeratorPerformanceFormula } from "./validation";
import { DEAERATOR_PERFORMANCE_SIMULATION_INPUT, type DeaeratorPerformanceVariables } from "./variables";

export type DeaeratorPerformanceCapabilityResult = { metadata: typeof DEAERATOR_PERFORMANCE_METADATA; variables: DeaeratorPerformanceVariables; calculation: ReturnType<typeof calculateDeaeratorPerformance>; evidence: ReturnType<typeof buildDeaeratorPerformanceEvidence>; recommendation: ReturnType<typeof buildDeaeratorPerformanceRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runDeaeratorPerformanceCapability(variables: DeaeratorPerformanceVariables = DEAERATOR_PERFORMANCE_SIMULATION_INPUT): DeaeratorPerformanceCapabilityResult {
  const calculation = calculateDeaeratorPerformance(variables);
  const evidence = buildDeaeratorPerformanceEvidence(variables, calculation);
  const recommendation = buildDeaeratorPerformanceRecommendation(calculation, evidence);
  return { metadata: DEAERATOR_PERFORMANCE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { DEAERATOR_PERFORMANCE_METADATA } from "./metadata";
export { mapDeaeratorPerformanceToDrawer } from "./map-to-drawer";
