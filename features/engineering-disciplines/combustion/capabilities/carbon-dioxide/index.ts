import { buildCarbonDioxideEvidence } from "./evidence";
import type { CarbonDioxideEvidence } from "./evidence";
import { calculateCarbonDioxide } from "./formula";
import type { CarbonDioxideCalculationResult } from "./formula";
import { CARBON_DIOXIDE_METADATA } from "./metadata";
import type { CarbonDioxideMetadata } from "./metadata";
import { buildCarbonDioxideRecommendation } from "./recommendation";
import type { CarbonDioxideRecommendation } from "./recommendation";
import { getValidationSummary, validateCarbonDioxideFormula, type CarbonDioxideValidationCase } from "./validation";
import { CARBON_DIOXIDE_SIMULATION_INPUT, type CarbonDioxideVariables } from "./variables";

export type CarbonDioxideCapabilityResult = {
  metadata: CarbonDioxideMetadata; variables: CarbonDioxideVariables;
  calculation: CarbonDioxideCalculationResult; evidence: CarbonDioxideEvidence;
  recommendation: CarbonDioxideRecommendation;
  validation: { cases: CarbonDioxideValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runCarbonDioxideCapability(variables: CarbonDioxideVariables = CARBON_DIOXIDE_SIMULATION_INPUT): CarbonDioxideCapabilityResult {
  const calculation = calculateCarbonDioxide(variables);
  const evidence = buildCarbonDioxideEvidence(variables, calculation);
  const recommendation = buildCarbonDioxideRecommendation(calculation, evidence);
  return { metadata: CARBON_DIOXIDE_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateCarbonDioxideFormula(), summary: getValidationSummary() } };
}

export { CARBON_DIOXIDE_METADATA } from "./metadata";
export { CARBON_DIOXIDE_SIMULATION_INPUT, type CarbonDioxideVariables } from "./variables";
export { CARBON_DIOXIDE_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateCarbonDioxide, type CarbonDioxideCalculationResult } from "./formula";
export { buildCarbonDioxideEvidence, type CarbonDioxideEvidence } from "./evidence";
export { buildCarbonDioxideRecommendation, type CarbonDioxideRecommendation } from "./recommendation";
export { mapCarbonDioxideToDrawerEvidence } from "./map-to-drawer-evidence";
