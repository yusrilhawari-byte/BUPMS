import { buildOxygenEvidence } from "./evidence";
import type { OxygenEvidence } from "./evidence";
import { calculateOxygen } from "./formula";
import type { OxygenCalculationResult } from "./formula";
import { OXYGEN_METADATA } from "./metadata";
import type { OxygenMetadata } from "./metadata";
import { buildOxygenRecommendation } from "./recommendation";
import type { OxygenRecommendation } from "./recommendation";
import { getValidationSummary, validateOxygenFormula, type OxygenValidationCase } from "./validation";
import { OXYGEN_SIMULATION_INPUT, type OxygenVariables } from "./variables";

export type OxygenCapabilityResult = {
  metadata: OxygenMetadata; variables: OxygenVariables;
  calculation: OxygenCalculationResult; evidence: OxygenEvidence;
  recommendation: OxygenRecommendation;
  validation: { cases: OxygenValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runOxygenCapability(variables: OxygenVariables = OXYGEN_SIMULATION_INPUT): OxygenCapabilityResult {
  const calculation = calculateOxygen(variables);
  const evidence = buildOxygenEvidence(variables, calculation);
  const recommendation = buildOxygenRecommendation(calculation, evidence);
  return { metadata: OXYGEN_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateOxygenFormula(), summary: getValidationSummary() } };
}

export { OXYGEN_METADATA } from "./metadata";
export { OXYGEN_SIMULATION_INPUT, type OxygenVariables } from "./variables";
export { OXYGEN_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateOxygen, type OxygenCalculationResult } from "./formula";
export { buildOxygenEvidence, type OxygenEvidence } from "./evidence";
export { buildOxygenRecommendation, type OxygenRecommendation } from "./recommendation";
export { mapOxygenToDrawerEvidence } from "./map-to-drawer-evidence";
