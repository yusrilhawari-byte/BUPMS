import { buildStackLossEvidence } from "./evidence";
import type { StackLossEvidence } from "./evidence";
import { calculateStackLoss } from "./formula";
import type { StackLossCalculationResult } from "./formula";
import { STACK_LOSS_METADATA } from "./metadata";
import type { StackLossMetadata } from "./metadata";
import { buildStackLossRecommendation } from "./recommendation";
import type { StackLossRecommendation } from "./recommendation";
import { getValidationSummary, validateStackLossFormula, type StackLossValidationCase } from "./validation";
import { STACK_LOSS_SIMULATION_INPUT, type StackLossVariables } from "./variables";

export type StackLossCapabilityResult = {
  metadata: StackLossMetadata; variables: StackLossVariables;
  calculation: StackLossCalculationResult; evidence: StackLossEvidence;
  recommendation: StackLossRecommendation;
  validation: { cases: StackLossValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runStackLossCapability(variables: StackLossVariables = STACK_LOSS_SIMULATION_INPUT): StackLossCapabilityResult {
  const calculation = calculateStackLoss(variables);
  const evidence = buildStackLossEvidence(variables, calculation);
  const recommendation = buildStackLossRecommendation(calculation, evidence);
  return { metadata: STACK_LOSS_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateStackLossFormula(), summary: getValidationSummary() } };
}

export { STACK_LOSS_METADATA } from "./metadata";
export { STACK_LOSS_SIMULATION_INPUT, type StackLossVariables } from "./variables";
export { STACK_LOSS_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateStackLoss, type StackLossCalculationResult } from "./formula";
export { buildStackLossEvidence, type StackLossEvidence } from "./evidence";
export { buildStackLossRecommendation, type StackLossRecommendation } from "./recommendation";
export { mapStackLossToDrawerEvidence } from "./map-to-drawer-evidence";
