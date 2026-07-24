import { buildSoftenerPerformanceEvidence } from "./evidence";
import { calculateSoftenerPerformance } from "./formula";
import { SOFTENER_PERFORMANCE_METADATA } from "./metadata";
import { buildSoftenerPerformanceRecommendation } from "./recommendation";
import { getValidationSummary, validateSoftenerPerformanceFormula } from "./validation";
import { SOFTENER_PERFORMANCE_SIMULATION_INPUT, type SoftenerPerformanceVariables } from "./variables";

export type SoftenerPerformanceCapabilityResult = { metadata: typeof SOFTENER_PERFORMANCE_METADATA; variables: SoftenerPerformanceVariables; calculation: ReturnType<typeof calculateSoftenerPerformance>; evidence: ReturnType<typeof buildSoftenerPerformanceEvidence>; recommendation: ReturnType<typeof buildSoftenerPerformanceRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runSoftenerPerformanceCapability(variables: SoftenerPerformanceVariables = SOFTENER_PERFORMANCE_SIMULATION_INPUT): SoftenerPerformanceCapabilityResult {
  const calculation = calculateSoftenerPerformance(variables);
  const evidence = buildSoftenerPerformanceEvidence(variables, calculation);
  const recommendation = buildSoftenerPerformanceRecommendation(calculation, evidence);
  return { metadata: SOFTENER_PERFORMANCE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { SOFTENER_PERFORMANCE_METADATA } from "./metadata";
export { mapSoftenerPerformanceToDrawer } from "./map-to-drawer";
