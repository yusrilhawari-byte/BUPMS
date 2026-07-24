import { buildDeaeratorWaterQualityEvidence } from "./evidence";
import { calculateDeaeratorWaterQuality } from "./formula";
import { DEAERATOR_WATER_QUALITY_METADATA } from "./metadata";
import { buildDeaeratorWaterQualityRecommendation } from "./recommendation";
import { getValidationSummary, validateDeaeratorWaterQualityFormula } from "./validation";
import { DEAERATOR_WATER_QUALITY_SIMULATION_INPUT, type DeaeratorWaterQualityVariables } from "./variables";

export type DeaeratorWaterQualityCapabilityResult = { metadata: typeof DEAERATOR_WATER_QUALITY_METADATA; variables: DeaeratorWaterQualityVariables; calculation: ReturnType<typeof calculateDeaeratorWaterQuality>; evidence: ReturnType<typeof buildDeaeratorWaterQualityEvidence>; recommendation: ReturnType<typeof buildDeaeratorWaterQualityRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runDeaeratorWaterQualityCapability(variables: DeaeratorWaterQualityVariables = DEAERATOR_WATER_QUALITY_SIMULATION_INPUT): DeaeratorWaterQualityCapabilityResult {
  const calculation = calculateDeaeratorWaterQuality(variables);
  const evidence = buildDeaeratorWaterQualityEvidence(variables, calculation);
  const recommendation = buildDeaeratorWaterQualityRecommendation(calculation, evidence);
  return { metadata: DEAERATOR_WATER_QUALITY_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { DEAERATOR_WATER_QUALITY_METADATA } from "./metadata";
export { mapDeaeratorWaterQualityToDrawer } from "./map-to-drawer";
