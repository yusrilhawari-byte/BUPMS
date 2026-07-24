import type { PhManagementCalculationResult } from "./formula";
import { PH_MANAGEMENT_METADATA } from "./metadata";
import type { PhManagementVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type PhManagementEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildPhManagementEvidence(variables: PhManagementVariables, calculation: PhManagementCalculationResult): PhManagementEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${PH_MANAGEMENT_METADATA.title}: ${calculation.phManagementIndex} ${PH_MANAGEMENT_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Feedwater pH outside operating window affects chemical program effectiveness and corrosion.",
    possibleRootCause: "Incorrect chemical dosing, makeup water quality change, or pH probe fault.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Review chemical program and calibrate pH analyzers.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${PH_MANAGEMENT_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.phManagementIndex}`,
  };
}
