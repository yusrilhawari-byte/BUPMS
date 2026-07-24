import { buildCombustionEfficiencyEvidence } from "./evidence";
import type { CombustionEfficiencyEvidence } from "./evidence";
import { calculateCombustionEfficiency } from "./formula";
import type { CombustionEfficiencyCalculationResult } from "./formula";
import { COMBUSTION_EFFICIENCY_METADATA } from "./metadata";
import type { CombustionEfficiencyMetadata } from "./metadata";
import { buildCombustionEfficiencyRecommendation } from "./recommendation";
import type { CombustionEfficiencyRecommendation } from "./recommendation";
import { getValidationSummary, validateCombustionEfficiencyFormula, type CombustionEfficiencyValidationCase } from "./validation";
import { COMBUSTION_EFFICIENCY_SIMULATION_INPUT, type CombustionEfficiencyVariables } from "./variables";

export type CombustionEfficiencyCapabilityResult = {
  metadata: CombustionEfficiencyMetadata; variables: CombustionEfficiencyVariables;
  calculation: CombustionEfficiencyCalculationResult; evidence: CombustionEfficiencyEvidence;
  recommendation: CombustionEfficiencyRecommendation;
  validation: { cases: CombustionEfficiencyValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runCombustionEfficiencyCapability(variables: CombustionEfficiencyVariables = COMBUSTION_EFFICIENCY_SIMULATION_INPUT): CombustionEfficiencyCapabilityResult {
  const calculation = calculateCombustionEfficiency(variables);
  const evidence = buildCombustionEfficiencyEvidence(variables, calculation);
  const recommendation = buildCombustionEfficiencyRecommendation(calculation, evidence);
  return { metadata: COMBUSTION_EFFICIENCY_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateCombustionEfficiencyFormula(), summary: getValidationSummary() } };
}

export { COMBUSTION_EFFICIENCY_METADATA } from "./metadata";
export { COMBUSTION_EFFICIENCY_SIMULATION_INPUT, type CombustionEfficiencyVariables } from "./variables";
export { COMBUSTION_EFFICIENCY_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateCombustionEfficiency, type CombustionEfficiencyCalculationResult } from "./formula";
export { buildCombustionEfficiencyEvidence, type CombustionEfficiencyEvidence } from "./evidence";
export { buildCombustionEfficiencyRecommendation, type CombustionEfficiencyRecommendation } from "./recommendation";
export { mapCombustionEfficiencyToDrawerEvidence } from "./map-to-drawer-evidence";
