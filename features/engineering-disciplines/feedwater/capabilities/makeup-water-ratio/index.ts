import { buildMakeupWaterRatioEvidence } from "./evidence";
import { calculateMakeupWaterRatio } from "./formula";
import { MAKEUP_WATER_RATIO_METADATA } from "./metadata";
import { buildMakeupWaterRatioRecommendation } from "./recommendation";
import { getValidationSummary, validateMakeupWaterRatioFormula } from "./validation";
import { MAKEUP_WATER_RATIO_SIMULATION_INPUT, type MakeupWaterRatioVariables } from "./variables";

export type MakeupWaterRatioCapabilityResult = { metadata: typeof MAKEUP_WATER_RATIO_METADATA; variables: MakeupWaterRatioVariables; calculation: ReturnType<typeof calculateMakeupWaterRatio>; evidence: ReturnType<typeof buildMakeupWaterRatioEvidence>; recommendation: ReturnType<typeof buildMakeupWaterRatioRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runMakeupWaterRatioCapability(variables: MakeupWaterRatioVariables = MAKEUP_WATER_RATIO_SIMULATION_INPUT): MakeupWaterRatioCapabilityResult {
  const calculation = calculateMakeupWaterRatio(variables);
  const evidence = buildMakeupWaterRatioEvidence(variables, calculation);
  const recommendation = buildMakeupWaterRatioRecommendation(calculation, evidence);
  return { metadata: MAKEUP_WATER_RATIO_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { MAKEUP_WATER_RATIO_METADATA } from "./metadata";
export { mapMakeupWaterRatioToDrawer } from "./map-to-drawer";
