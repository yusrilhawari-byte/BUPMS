import { buildFlueGasLossEvidence } from "./evidence";
import type { FlueGasLossEvidence } from "./evidence";
import { calculateFlueGasLoss } from "./formula";
import type { FlueGasLossCalculationResult } from "./formula";
import { FLUE_GAS_LOSS_METADATA } from "./metadata";
import type { FlueGasLossMetadata } from "./metadata";
import { buildFlueGasLossRecommendation } from "./recommendation";
import type { FlueGasLossRecommendation } from "./recommendation";
import { getValidationSummary, validateFlueGasLossFormula, type FlueGasLossValidationCase } from "./validation";
import { FLUE_GAS_LOSS_SIMULATION_INPUT, type FlueGasLossVariables } from "./variables";

export type FlueGasLossCapabilityResult = {
  metadata: FlueGasLossMetadata; variables: FlueGasLossVariables;
  calculation: FlueGasLossCalculationResult; evidence: FlueGasLossEvidence;
  recommendation: FlueGasLossRecommendation;
  validation: { cases: FlueGasLossValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runFlueGasLossCapability(variables: FlueGasLossVariables = FLUE_GAS_LOSS_SIMULATION_INPUT): FlueGasLossCapabilityResult {
  const calculation = calculateFlueGasLoss(variables);
  const evidence = buildFlueGasLossEvidence(variables, calculation);
  const recommendation = buildFlueGasLossRecommendation(calculation, evidence);
  return { metadata: FLUE_GAS_LOSS_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateFlueGasLossFormula(), summary: getValidationSummary() } };
}

export { FLUE_GAS_LOSS_METADATA } from "./metadata";
export { FLUE_GAS_LOSS_SIMULATION_INPUT, type FlueGasLossVariables } from "./variables";
export { FLUE_GAS_LOSS_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateFlueGasLoss, type FlueGasLossCalculationResult } from "./formula";
export { buildFlueGasLossEvidence, type FlueGasLossEvidence } from "./evidence";
export { buildFlueGasLossRecommendation, type FlueGasLossRecommendation } from "./recommendation";
export { mapFlueGasLossToDrawerEvidence } from "./map-to-drawer-evidence";
