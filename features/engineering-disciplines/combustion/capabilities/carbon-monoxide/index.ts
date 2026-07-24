import { buildCarbonMonoxideEvidence } from "./evidence";
import type { CarbonMonoxideEvidence } from "./evidence";
import { calculateCarbonMonoxide } from "./formula";
import type { CarbonMonoxideCalculationResult } from "./formula";
import { CARBON_MONOXIDE_METADATA } from "./metadata";
import type { CarbonMonoxideMetadata } from "./metadata";
import { buildCarbonMonoxideRecommendation } from "./recommendation";
import type { CarbonMonoxideRecommendation } from "./recommendation";
import { getValidationSummary, validateCarbonMonoxideFormula, type CarbonMonoxideValidationCase } from "./validation";
import { CARBON_MONOXIDE_SIMULATION_INPUT, type CarbonMonoxideVariables } from "./variables";

export type CarbonMonoxideCapabilityResult = {
  metadata: CarbonMonoxideMetadata; variables: CarbonMonoxideVariables;
  calculation: CarbonMonoxideCalculationResult; evidence: CarbonMonoxideEvidence;
  recommendation: CarbonMonoxideRecommendation;
  validation: { cases: CarbonMonoxideValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runCarbonMonoxideCapability(variables: CarbonMonoxideVariables = CARBON_MONOXIDE_SIMULATION_INPUT): CarbonMonoxideCapabilityResult {
  const calculation = calculateCarbonMonoxide(variables);
  const evidence = buildCarbonMonoxideEvidence(variables, calculation);
  const recommendation = buildCarbonMonoxideRecommendation(calculation, evidence);
  return { metadata: CARBON_MONOXIDE_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateCarbonMonoxideFormula(), summary: getValidationSummary() } };
}

export { CARBON_MONOXIDE_METADATA } from "./metadata";
export { CARBON_MONOXIDE_SIMULATION_INPUT, type CarbonMonoxideVariables } from "./variables";
export { CARBON_MONOXIDE_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateCarbonMonoxide, type CarbonMonoxideCalculationResult } from "./formula";
export { buildCarbonMonoxideEvidence, type CarbonMonoxideEvidence } from "./evidence";
export { buildCarbonMonoxideRecommendation, type CarbonMonoxideRecommendation } from "./recommendation";
export { mapCarbonMonoxideToDrawerEvidence } from "./map-to-drawer-evidence";
