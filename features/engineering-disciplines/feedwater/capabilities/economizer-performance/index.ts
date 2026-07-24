import { buildEconomizerPerformanceEvidence } from "./evidence";
import { calculateEconomizerPerformance } from "./formula";
import { ECONOMIZER_PERFORMANCE_METADATA } from "./metadata";
import { buildEconomizerPerformanceRecommendation } from "./recommendation";
import { getValidationSummary, validateEconomizerPerformanceFormula } from "./validation";
import { ECONOMIZER_PERFORMANCE_SIMULATION_INPUT, type EconomizerPerformanceVariables } from "./variables";

export type EconomizerPerformanceCapabilityResult = { metadata: typeof ECONOMIZER_PERFORMANCE_METADATA; variables: EconomizerPerformanceVariables; calculation: ReturnType<typeof calculateEconomizerPerformance>; evidence: ReturnType<typeof buildEconomizerPerformanceEvidence>; recommendation: ReturnType<typeof buildEconomizerPerformanceRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runEconomizerPerformanceCapability(variables: EconomizerPerformanceVariables = ECONOMIZER_PERFORMANCE_SIMULATION_INPUT): EconomizerPerformanceCapabilityResult {
  const calculation = calculateEconomizerPerformance(variables);
  const evidence = buildEconomizerPerformanceEvidence(variables, calculation);
  const recommendation = buildEconomizerPerformanceRecommendation(calculation, evidence);
  return { metadata: ECONOMIZER_PERFORMANCE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { ECONOMIZER_PERFORMANCE_METADATA } from "./metadata";
export { mapEconomizerPerformanceToDrawer } from "./map-to-drawer";
