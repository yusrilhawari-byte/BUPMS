/**
 * Boiler Efficiency Engineering Capability — Golden Template
 *
 * Orchestrates the complete engineering workflow:
 * Simulation Dataset → Formula → Threshold → Evidence → Recommendation
 */

import { buildBoilerEfficiencyEvidence } from "./evidence";
import type { BoilerEfficiencyEvidence } from "./evidence";
import { calculateBoilerEfficiency } from "./formula";
import type { BoilerEfficiencyCalculationResult } from "./formula";
import { BOILER_EFFICIENCY_METADATA } from "./metadata";
import type { BoilerEfficiencyMetadata } from "./metadata";
import { buildBoilerEfficiencyRecommendation } from "./recommendation";
import type { BoilerEfficiencyRecommendation } from "./recommendation";
import {
  getValidationSummary,
  validateBoilerEfficiencyFormula,
  type BoilerEfficiencyValidationCase,
} from "./validation";
import {
  BOILER_EFFICIENCY_SIMULATION_INPUT,
  type BoilerEfficiencyVariables,
} from "./variables";

export type BoilerEfficiencyCapabilityResult = {
  metadata: BoilerEfficiencyMetadata;
  variables: BoilerEfficiencyVariables;
  calculation: BoilerEfficiencyCalculationResult;
  evidence: BoilerEfficiencyEvidence;
  recommendation: BoilerEfficiencyRecommendation;
  validation: {
    cases: BoilerEfficiencyValidationCase[];
    summary: ReturnType<typeof getValidationSummary>;
  };
};

/**
 * Runs the complete Boiler Efficiency engineering capability pipeline.
 * This is the single entry point for all capability output.
 */
export function runBoilerEfficiencyCapability(
  variables: BoilerEfficiencyVariables = BOILER_EFFICIENCY_SIMULATION_INPUT
): BoilerEfficiencyCapabilityResult {
  const calculation = calculateBoilerEfficiency(variables);
  const evidence = buildBoilerEfficiencyEvidence(variables, calculation);
  const recommendation = buildBoilerEfficiencyRecommendation(
    calculation,
    evidence
  );
  const validationCases = validateBoilerEfficiencyFormula();
  const validationSummary = getValidationSummary();

  return {
    metadata: BOILER_EFFICIENCY_METADATA,
    variables,
    calculation,
    evidence,
    recommendation,
    validation: {
      cases: validationCases,
      summary: validationSummary,
    },
  };
}

// Re-exports for engineering traceability
export { BOILER_EFFICIENCY_METADATA } from "./metadata";
export {
  BOILER_EFFICIENCY_SIMULATION_INPUT,
  type BoilerEfficiencyVariables,
  type EngineeringVariable,
} from "./variables";
export {
  BOILER_EFFICIENCY_THRESHOLDS,
  type BoilerEfficiencyThresholds,
  type EfficiencyStatus,
} from "./thresholds";
export {
  calculateBoilerEfficiency,
  type BoilerEfficiencyCalculationResult,
} from "./formula";
export {
  validateBoilerEfficiencyFormula,
  getValidationSummary,
  type BoilerEfficiencyValidationCase,
  type ValidationResult,
} from "./validation";
export {
  buildBoilerEfficiencyEvidence,
  type BoilerEfficiencyEvidence,
} from "./evidence";
export {
  buildBoilerEfficiencyRecommendation,
  type BoilerEfficiencyRecommendation,
  type RecommendationSeverity,
} from "./recommendation";
export { mapBoilerEfficiencyToDrawerEvidence } from "./map-to-drawer-evidence";
