import { buildPhManagementEvidence } from "./evidence";
import { calculatePhManagement } from "./formula";
import { PH_MANAGEMENT_METADATA } from "./metadata";
import { buildPhManagementRecommendation } from "./recommendation";
import { getValidationSummary, validatePhManagementFormula } from "./validation";
import { PH_MANAGEMENT_SIMULATION_INPUT, type PhManagementVariables } from "./variables";

export type PhManagementCapabilityResult = { metadata: typeof PH_MANAGEMENT_METADATA; variables: PhManagementVariables; calculation: ReturnType<typeof calculatePhManagement>; evidence: ReturnType<typeof buildPhManagementEvidence>; recommendation: ReturnType<typeof buildPhManagementRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runPhManagementCapability(variables: PhManagementVariables = PH_MANAGEMENT_SIMULATION_INPUT): PhManagementCapabilityResult {
  const calculation = calculatePhManagement(variables);
  const evidence = buildPhManagementEvidence(variables, calculation);
  const recommendation = buildPhManagementRecommendation(calculation, evidence);
  return { metadata: PH_MANAGEMENT_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { PH_MANAGEMENT_METADATA } from "./metadata";
export { mapPhManagementToDrawer } from "./map-to-drawer";
