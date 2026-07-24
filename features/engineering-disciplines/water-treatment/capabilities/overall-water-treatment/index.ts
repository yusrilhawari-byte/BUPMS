import { buildOverallWaterTreatmentEvidence } from "./evidence";
import { calculateOverallWaterTreatment } from "./formula";
import { OVERALL_WATER_TREATMENT_METADATA } from "./metadata";
import { buildOverallWaterTreatmentRecommendation } from "./recommendation";
import { getValidationSummary, validateOverallWaterTreatmentFormula } from "./validation";
import { OVERALL_WATER_TREATMENT_SIMULATION_INPUT, type OverallWaterTreatmentVariables } from "./variables";

export type OverallWaterTreatmentCapabilityResult = { metadata: typeof OVERALL_WATER_TREATMENT_METADATA; variables: OverallWaterTreatmentVariables; calculation: ReturnType<typeof calculateOverallWaterTreatment>; evidence: ReturnType<typeof buildOverallWaterTreatmentEvidence>; recommendation: ReturnType<typeof buildOverallWaterTreatmentRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runOverallWaterTreatmentCapability(variables: OverallWaterTreatmentVariables = OVERALL_WATER_TREATMENT_SIMULATION_INPUT): OverallWaterTreatmentCapabilityResult {
  const calculation = calculateOverallWaterTreatment(variables);
  const evidence = buildOverallWaterTreatmentEvidence(variables, calculation);
  const recommendation = buildOverallWaterTreatmentRecommendation(calculation, evidence);
  return { metadata: OVERALL_WATER_TREATMENT_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { OVERALL_WATER_TREATMENT_METADATA } from "./metadata";
export { mapOverallWaterTreatmentToDrawer } from "./map-to-drawer";
