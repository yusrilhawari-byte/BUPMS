import { buildResinHealthEvidence } from "./evidence";
import { calculateResinHealth } from "./formula";
import { RESIN_HEALTH_METADATA } from "./metadata";
import { buildResinHealthRecommendation } from "./recommendation";
import { getValidationSummary, validateResinHealthFormula } from "./validation";
import { RESIN_HEALTH_SIMULATION_INPUT, type ResinHealthVariables } from "./variables";

export type ResinHealthCapabilityResult = { metadata: typeof RESIN_HEALTH_METADATA; variables: ResinHealthVariables; calculation: ReturnType<typeof calculateResinHealth>; evidence: ReturnType<typeof buildResinHealthEvidence>; recommendation: ReturnType<typeof buildResinHealthRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runResinHealthCapability(variables: ResinHealthVariables = RESIN_HEALTH_SIMULATION_INPUT): ResinHealthCapabilityResult {
  const calculation = calculateResinHealth(variables);
  const evidence = buildResinHealthEvidence(variables, calculation);
  const recommendation = buildResinHealthRecommendation(calculation, evidence);
  return { metadata: RESIN_HEALTH_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { RESIN_HEALTH_METADATA } from "./metadata";
export { mapResinHealthToDrawer } from "./map-to-drawer";
