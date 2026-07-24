import { buildCondensateReturnEvidence } from "./evidence";
import { calculateCondensateReturn } from "./formula";
import { CONDENSATE_RETURN_METADATA } from "./metadata";
import { buildCondensateReturnRecommendation } from "./recommendation";
import { getValidationSummary, validateCondensateReturnFormula } from "./validation";
import { CONDENSATE_RETURN_SIMULATION_INPUT, type CondensateReturnVariables } from "./variables";

export type CondensateReturnCapabilityResult = { metadata: typeof CONDENSATE_RETURN_METADATA; variables: CondensateReturnVariables; calculation: ReturnType<typeof calculateCondensateReturn>; evidence: ReturnType<typeof buildCondensateReturnEvidence>; recommendation: ReturnType<typeof buildCondensateReturnRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runCondensateReturnCapability(variables: CondensateReturnVariables = CONDENSATE_RETURN_SIMULATION_INPUT): CondensateReturnCapabilityResult {
  const calculation = calculateCondensateReturn(variables);
  const evidence = buildCondensateReturnEvidence(variables, calculation);
  const recommendation = buildCondensateReturnRecommendation(calculation, evidence);
  return { metadata: CONDENSATE_RETURN_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { CONDENSATE_RETURN_METADATA } from "./metadata";
export { mapCondensateReturnToDrawer } from "./map-to-drawer";
