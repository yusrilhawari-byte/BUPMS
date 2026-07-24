import { buildFlashTankPerformanceEvidence } from "./evidence";
import { calculateFlashTankPerformance } from "./formula";
import { FLASH_TANK_PERFORMANCE_METADATA } from "./metadata";
import { buildFlashTankPerformanceRecommendation } from "./recommendation";
import { getValidationSummary, validateFlashTankPerformanceFormula } from "./validation";
import { FLASH_TANK_PERFORMANCE_SIMULATION_INPUT, type FlashTankPerformanceVariables } from "./variables";

export type FlashTankPerformanceCapabilityResult = { metadata: typeof FLASH_TANK_PERFORMANCE_METADATA; variables: FlashTankPerformanceVariables; calculation: ReturnType<typeof calculateFlashTankPerformance>; evidence: ReturnType<typeof buildFlashTankPerformanceEvidence>; recommendation: ReturnType<typeof buildFlashTankPerformanceRecommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function runFlashTankPerformanceCapability(variables: FlashTankPerformanceVariables = FLASH_TANK_PERFORMANCE_SIMULATION_INPUT): FlashTankPerformanceCapabilityResult {
  const calculation = calculateFlashTankPerformance(variables);
  const evidence = buildFlashTankPerformanceEvidence(variables, calculation);
  const recommendation = buildFlashTankPerformanceRecommendation(calculation, evidence);
  return { metadata: FLASH_TANK_PERFORMANCE_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { FLASH_TANK_PERFORMANCE_METADATA } from "./metadata";
export { mapFlashTankPerformanceToDrawer } from "./map-to-drawer";
