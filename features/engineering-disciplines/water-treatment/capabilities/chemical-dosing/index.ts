import { buildChemicalDosingEvidence } from "./evidence";
import { calculateChemicalDosing } from "./formula";
import { CHEMICAL_DOSING_METADATA } from "./metadata";
import { buildChemicalDosingRecommendation } from "./recommendation";
import { getValidationSummary, validateChemicalDosingFormula } from "./validation";
import { CHEMICAL_DOSING_SIMULATION_INPUT, type ChemicalDosingVariables } from "./variables";

export type ChemicalDosingCapabilityResult = { metadata: typeof CHEMICAL_DOSING_METADATA; variables: ChemicalDosingVariables; calculation: ReturnType<typeof calculateChemicalDosing>; evidence: ReturnType<typeof buildChemicalDosingEvidence>; recommendation: ReturnType<typeof buildChemicalDosingRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runChemicalDosingCapability(variables: ChemicalDosingVariables = CHEMICAL_DOSING_SIMULATION_INPUT): ChemicalDosingCapabilityResult {
  const calculation = calculateChemicalDosing(variables);
  const evidence = buildChemicalDosingEvidence(variables, calculation);
  const recommendation = buildChemicalDosingRecommendation(calculation, evidence);
  return { metadata: CHEMICAL_DOSING_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { CHEMICAL_DOSING_METADATA } from "./metadata";
export { mapChemicalDosingToDrawer } from "./map-to-drawer";
