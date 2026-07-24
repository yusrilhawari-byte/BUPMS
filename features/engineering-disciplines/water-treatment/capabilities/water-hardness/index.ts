import { buildWaterHardnessEvidence } from "./evidence";
import { calculateWaterHardness } from "./formula";
import { WATER_HARDNESS_METADATA } from "./metadata";
import { buildWaterHardnessRecommendation } from "./recommendation";
import { getValidationSummary, validateWaterHardnessFormula } from "./validation";
import { WATER_HARDNESS_SIMULATION_INPUT, type WaterHardnessVariables } from "./variables";

export type WaterHardnessCapabilityResult = { metadata: typeof WATER_HARDNESS_METADATA; variables: WaterHardnessVariables; calculation: ReturnType<typeof calculateWaterHardness>; evidence: ReturnType<typeof buildWaterHardnessEvidence>; recommendation: ReturnType<typeof buildWaterHardnessRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runWaterHardnessCapability(variables: WaterHardnessVariables = WATER_HARDNESS_SIMULATION_INPUT): WaterHardnessCapabilityResult {
  const calculation = calculateWaterHardness(variables);
  const evidence = buildWaterHardnessEvidence(variables, calculation);
  const recommendation = buildWaterHardnessRecommendation(calculation, evidence);
  return { metadata: WATER_HARDNESS_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { WATER_HARDNESS_METADATA } from "./metadata";
export { mapWaterHardnessToDrawer } from "./map-to-drawer";
