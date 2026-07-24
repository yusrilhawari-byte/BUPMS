import type { ConductivityManagementCalculationResult } from "./formula";
import { CONDUCTIVITY_MANAGEMENT_METADATA } from "./metadata";
import type { ConductivityManagementVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type ConductivityManagementEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildConductivityManagementEvidence(variables: ConductivityManagementVariables, calculation: ConductivityManagementCalculationResult): ConductivityManagementEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${CONDUCTIVITY_MANAGEMENT_METADATA.title}: ${calculation.conductivityManagementIndex} ${CONDUCTIVITY_MANAGEMENT_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "High boiler conductivity without adequate blowdown increases scale and corrosion risk.",
    possibleRootCause: "Insufficient blowdown, contaminant ingress, or conductivity probe drift.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Adjust blowdown rate and verify conductivity control loop.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${CONDUCTIVITY_MANAGEMENT_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 90 | Actual: ${calculation.conductivityManagementIndex}`,
  };
}
