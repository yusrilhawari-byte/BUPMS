import { buildCyclesOfConcentrationEvidence } from "./evidence";
import { calculateCyclesOfConcentration } from "./formula";
import { CYCLES_OF_CONCENTRATION_METADATA } from "./metadata";
import { buildCyclesOfConcentrationRecommendation } from "./recommendation";
import { getValidationSummary, validateCyclesOfConcentrationFormula } from "./validation";
import { CYCLES_OF_CONCENTRATION_SIMULATION_INPUT, type CyclesOfConcentrationVariables } from "./variables";

export type CyclesOfConcentrationCapabilityResult = { metadata: typeof CYCLES_OF_CONCENTRATION_METADATA; variables: CyclesOfConcentrationVariables; calculation: ReturnType<typeof calculateCyclesOfConcentration>; evidence: ReturnType<typeof buildCyclesOfConcentrationEvidence>; recommendation: ReturnType<typeof buildCyclesOfConcentrationRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runCyclesOfConcentrationCapability(variables: CyclesOfConcentrationVariables = CYCLES_OF_CONCENTRATION_SIMULATION_INPUT): CyclesOfConcentrationCapabilityResult {
  const calculation = calculateCyclesOfConcentration(variables);
  const evidence = buildCyclesOfConcentrationEvidence(variables, calculation);
  const recommendation = buildCyclesOfConcentrationRecommendation(calculation, evidence);
  return { metadata: CYCLES_OF_CONCENTRATION_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { CYCLES_OF_CONCENTRATION_METADATA } from "./metadata";
export { mapCyclesOfConcentrationToDrawer } from "./map-to-drawer";
