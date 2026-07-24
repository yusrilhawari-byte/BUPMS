import type { FlashTankPerformanceCalculationResult } from "./formula";
import { FLASH_TANK_PERFORMANCE_METADATA } from "./metadata";
import type { FlashTankPerformanceVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type FlashTankPerformanceEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildFlashTankPerformanceEvidence(variables: FlashTankPerformanceVariables, calculation: FlashTankPerformanceCalculationResult): FlashTankPerformanceEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${FLASH_TANK_PERFORMANCE_METADATA.title}: ${calculation.flashRecoveryIndex} ${FLASH_TANK_PERFORMANCE_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Low flash tank recovery wastes condensate energy and increases fuel demand.",
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${FLASH_TANK_PERFORMANCE_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 85 | Actual: ${calculation.flashRecoveryIndex}`,
  };
}
