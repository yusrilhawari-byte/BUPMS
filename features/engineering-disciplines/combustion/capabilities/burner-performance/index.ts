import { buildBurnerPerformanceEvidence } from "./evidence";
import type { BurnerPerformanceEvidence } from "./evidence";
import { calculateBurnerPerformance } from "./formula";
import type { BurnerPerformanceCalculationResult } from "./formula";
import { BURNER_PERFORMANCE_METADATA } from "./metadata";
import type { BurnerPerformanceMetadata } from "./metadata";
import { buildBurnerPerformanceRecommendation } from "./recommendation";
import type { BurnerPerformanceRecommendation } from "./recommendation";
import { getValidationSummary, validateBurnerPerformanceFormula, type BurnerPerformanceValidationCase } from "./validation";
import { BURNER_PERFORMANCE_SIMULATION_INPUT, type BurnerPerformanceVariables } from "./variables";

export type BurnerPerformanceCapabilityResult = {
  metadata: BurnerPerformanceMetadata; variables: BurnerPerformanceVariables;
  calculation: BurnerPerformanceCalculationResult; evidence: BurnerPerformanceEvidence;
  recommendation: BurnerPerformanceRecommendation;
  validation: { cases: BurnerPerformanceValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function runBurnerPerformanceCapability(variables: BurnerPerformanceVariables = BURNER_PERFORMANCE_SIMULATION_INPUT): BurnerPerformanceCapabilityResult {
  const calculation = calculateBurnerPerformance(variables);
  const evidence = buildBurnerPerformanceEvidence(variables, calculation);
  const recommendation = buildBurnerPerformanceRecommendation(calculation, evidence);
  return { metadata: BURNER_PERFORMANCE_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validateBurnerPerformanceFormula(), summary: getValidationSummary() } };
}

export { BURNER_PERFORMANCE_METADATA } from "./metadata";
export { BURNER_PERFORMANCE_SIMULATION_INPUT, type BurnerPerformanceVariables } from "./variables";
export { BURNER_PERFORMANCE_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculateBurnerPerformance, type BurnerPerformanceCalculationResult } from "./formula";
export { buildBurnerPerformanceEvidence, type BurnerPerformanceEvidence } from "./evidence";
export { buildBurnerPerformanceRecommendation, type BurnerPerformanceRecommendation } from "./recommendation";
export { mapBurnerPerformanceToDrawerEvidence } from "./map-to-drawer-evidence";
