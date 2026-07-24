import { buildBlowdownOptimizationEvidence } from "./evidence";
import { calculateBlowdownOptimization } from "./formula";
import { BLOWDOWN_OPTIMIZATION_METADATA } from "./metadata";
import { buildBlowdownOptimizationRecommendation } from "./recommendation";
import { getValidationSummary, validateBlowdownOptimizationFormula } from "./validation";
import { BLOWDOWN_OPTIMIZATION_SIMULATION_INPUT, type BlowdownOptimizationVariables } from "./variables";

export type BlowdownOptimizationCapabilityResult = { metadata: typeof BLOWDOWN_OPTIMIZATION_METADATA; variables: BlowdownOptimizationVariables; calculation: ReturnType<typeof calculateBlowdownOptimization>; evidence: ReturnType<typeof buildBlowdownOptimizationEvidence>; recommendation: ReturnType<typeof buildBlowdownOptimizationRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runBlowdownOptimizationCapability(variables: BlowdownOptimizationVariables = BLOWDOWN_OPTIMIZATION_SIMULATION_INPUT): BlowdownOptimizationCapabilityResult {
  const calculation = calculateBlowdownOptimization(variables);
  const evidence = buildBlowdownOptimizationEvidence(variables, calculation);
  const recommendation = buildBlowdownOptimizationRecommendation(calculation, evidence);
  return { metadata: BLOWDOWN_OPTIMIZATION_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { BLOWDOWN_OPTIMIZATION_METADATA } from "./metadata";
export { mapBlowdownOptimizationToDrawer } from "./map-to-drawer";
