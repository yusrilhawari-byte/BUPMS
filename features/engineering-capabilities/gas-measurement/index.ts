import { buildGasMeasurementEvidence } from "./evidence";
import type { GasMeasurementEvidence } from "./evidence";
import { calculateGasMeasurement } from "./formula";
import type { GasMeasurementCalculationResult } from "./formula";
import { GAS_MEASUREMENT_METADATA } from "./metadata";
import type { GasMeasurementMetadata } from "./metadata";
import { buildGasMeasurementRecommendation } from "./recommendation";
import type { GasMeasurementRecommendation } from "./recommendation";
import {
  getValidationSummary,
  validateGasMeasurementFormula,
  type GasMeasurementValidationCase,
} from "./validation";
import {
  GAS_MEASUREMENT_SIMULATION_INPUT,
  type GasMeasurementVariables,
} from "./variables";

export type GasMeasurementCapabilityResult = {
  metadata: GasMeasurementMetadata;
  variables: GasMeasurementVariables;
  calculation: GasMeasurementCalculationResult;
  evidence: GasMeasurementEvidence;
  recommendation: GasMeasurementRecommendation;
  validation: {
    cases: GasMeasurementValidationCase[];
    summary: ReturnType<typeof getValidationSummary>;
  };
};

export function runGasMeasurementCapability(
  variables: GasMeasurementVariables = GAS_MEASUREMENT_SIMULATION_INPUT
): GasMeasurementCapabilityResult {
  const calculation = calculateGasMeasurement(variables);
  const evidence = buildGasMeasurementEvidence(variables, calculation);
  const recommendation = buildGasMeasurementRecommendation(calculation, evidence);

  return {
    metadata: GAS_MEASUREMENT_METADATA,
    variables,
    calculation,
    evidence,
    recommendation,
    validation: {
      cases: validateGasMeasurementFormula(),
      summary: getValidationSummary(),
    },
  };
}

export { GAS_MEASUREMENT_METADATA } from "./metadata";
export { GAS_MEASUREMENT_SIMULATION_INPUT, type GasMeasurementVariables } from "./variables";
export { calculateGasMeasurement, type GasMeasurementCalculationResult } from "./formula";
export { validateGasMeasurementFormula, getValidationSummary } from "./validation";
export { buildGasMeasurementEvidence, type GasMeasurementEvidence } from "./evidence";
export { buildGasMeasurementRecommendation, type GasMeasurementRecommendation } from "./recommendation";
export { mapGasMeasurementToDrawerEvidence } from "./map-to-drawer-evidence";
