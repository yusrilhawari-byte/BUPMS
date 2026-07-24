/**
 * Specific Gas Consumption Engineering Capability
 *
 * Orchestrates: Simulation Dataset → Formula → Threshold → Evidence → Recommendation
 */

import { buildSpecificGasEvidence } from "./evidence";
import type { SpecificGasEvidence } from "./evidence";
import { calculateSpecificGasConsumption } from "./formula";
import type { SpecificGasCalculationResult } from "./formula";
import { SPECIFIC_GAS_METADATA } from "./metadata";
import type { SpecificGasMetadata } from "./metadata";
import { buildSpecificGasRecommendation } from "./recommendation";
import type { SpecificGasRecommendation } from "./recommendation";
import {
  getValidationSummary,
  validateSpecificGasFormula,
  type SpecificGasValidationCase,
} from "./validation";
import {
  SPECIFIC_GAS_SIMULATION_INPUT,
  type SpecificGasVariables,
} from "./variables";

export type SpecificGasCapabilityResult = {
  metadata: SpecificGasMetadata;
  variables: SpecificGasVariables;
  calculation: SpecificGasCalculationResult;
  evidence: SpecificGasEvidence;
  recommendation: SpecificGasRecommendation;
  validation: {
    cases: SpecificGasValidationCase[];
    summary: ReturnType<typeof getValidationSummary>;
  };
};

export function runSpecificGasCapability(
  variables: SpecificGasVariables = SPECIFIC_GAS_SIMULATION_INPUT
): SpecificGasCapabilityResult {
  const calculation = calculateSpecificGasConsumption(variables);
  const evidence = buildSpecificGasEvidence(variables, calculation);
  const recommendation = buildSpecificGasRecommendation(
    calculation,
    evidence,
    variables
  );
  const validationCases = validateSpecificGasFormula();
  const validationSummary = getValidationSummary();

  return {
    metadata: SPECIFIC_GAS_METADATA,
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

export { SPECIFIC_GAS_METADATA } from "./metadata";
export {
  SPECIFIC_GAS_SIMULATION_INPUT,
  type SpecificGasVariables,
  type EngineeringVariable,
} from "./variables";
export {
  SPECIFIC_GAS_THRESHOLDS,
  type SpecificGasThresholds,
  type SpecificGasStatus,
  toKpiHealthStatus,
} from "./thresholds";
export {
  calculateSpecificGasConsumption,
  type SpecificGasCalculationResult,
} from "./formula";
export {
  validateSpecificGasFormula,
  getValidationSummary,
  type SpecificGasValidationCase,
  type ValidationResult,
} from "./validation";
export {
  buildSpecificGasEvidence,
  type SpecificGasEvidence,
} from "./evidence";
export {
  buildSpecificGasRecommendation,
  type SpecificGasRecommendation,
  type RecommendationSeverity,
} from "./recommendation";
export { mapSpecificGasToDrawerEvidence } from "./map-to-drawer-evidence";
