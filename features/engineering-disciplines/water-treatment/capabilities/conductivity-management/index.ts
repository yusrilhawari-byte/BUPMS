import { buildConductivityManagementEvidence } from "./evidence";
import { calculateConductivityManagement } from "./formula";
import { CONDUCTIVITY_MANAGEMENT_METADATA } from "./metadata";
import { buildConductivityManagementRecommendation } from "./recommendation";
import { getValidationSummary, validateConductivityManagementFormula } from "./validation";
import { CONDUCTIVITY_MANAGEMENT_SIMULATION_INPUT, type ConductivityManagementVariables } from "./variables";

export type ConductivityManagementCapabilityResult = { metadata: typeof CONDUCTIVITY_MANAGEMENT_METADATA; variables: ConductivityManagementVariables; calculation: ReturnType<typeof calculateConductivityManagement>; evidence: ReturnType<typeof buildConductivityManagementEvidence>; recommendation: ReturnType<typeof buildConductivityManagementRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runConductivityManagementCapability(variables: ConductivityManagementVariables = CONDUCTIVITY_MANAGEMENT_SIMULATION_INPUT): ConductivityManagementCapabilityResult {
  const calculation = calculateConductivityManagement(variables);
  const evidence = buildConductivityManagementEvidence(variables, calculation);
  const recommendation = buildConductivityManagementRecommendation(calculation, evidence);
  return { metadata: CONDUCTIVITY_MANAGEMENT_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { CONDUCTIVITY_MANAGEMENT_METADATA } from "./metadata";
export { mapConductivityManagementToDrawer } from "./map-to-drawer";
