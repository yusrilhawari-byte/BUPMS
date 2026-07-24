import { buildExcessAirEvidence } from "./evidence";
import type { ExcessAirEvidence } from "./evidence";
import { calculateExcessAir } from "./formula";
import type { ExcessAirCalculationResult } from "./formula";
import { EXCESS_AIR_METADATA } from "./metadata";
import type { ExcessAirMetadata } from "./metadata";
import { buildExcessAirRecommendation } from "./recommendation";
import type { ExcessAirRecommendation } from "./recommendation";
import { getValidationSummary, validateExcessAirFormula, type ExcessAirValidationCase } from "./validation";
import { EXCESS_AIR_SIMULATION_INPUT, type ExcessAirVariables } from "./variables";

export type ExcessAirCapabilityResult = {
  metadata: ExcessAirMetadata; variables: ExcessAirVariables;
  calculation: ExcessAirCalculationResult; evidence: ExcessAirEvidence;
  recommendation: ExcessAirRecommendation;
  validation: { cases: ExcessAirValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runExcessAirCapability(variables: ExcessAirVariables = EXCESS_AIR_SIMULATION_INPUT): ExcessAirCapabilityResult {
  const calculation = calculateExcessAir(variables);
  const evidence = buildExcessAirEvidence(variables, calculation);
  const recommendation = buildExcessAirRecommendation(calculation, evidence);
  return { metadata: EXCESS_AIR_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateExcessAirFormula(), summary: getValidationSummary() } };
}

export { EXCESS_AIR_METADATA } from "./metadata";
export { EXCESS_AIR_SIMULATION_INPUT, type ExcessAirVariables } from "./variables";
export { EXCESS_AIR_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateExcessAir, type ExcessAirCalculationResult } from "./formula";
export { buildExcessAirEvidence, type ExcessAirEvidence } from "./evidence";
export { buildExcessAirRecommendation, type ExcessAirRecommendation } from "./recommendation";
export { mapExcessAirToDrawerEvidence } from "./map-to-drawer-evidence";
