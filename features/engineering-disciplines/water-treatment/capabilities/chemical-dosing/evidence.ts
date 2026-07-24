import type { ChemicalDosingCalculationResult } from "./formula";
import { CHEMICAL_DOSING_METADATA } from "./metadata";
import type { ChemicalDosingVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type ChemicalDosingEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildChemicalDosingEvidence(variables: ChemicalDosingVariables, calculation: ChemicalDosingCalculationResult): ChemicalDosingEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${CHEMICAL_DOSING_METADATA.title}: ${calculation.chemicalDosingIndex} ${CHEMICAL_DOSING_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Inconsistent chemical dosing increases corrosion, scale, and program cost.",
    possibleRootCause: "Pump calibration drift, incorrect setpoints, or chemical inventory issue.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Adjust chemical dosing setpoints and verify pump calibration.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${CHEMICAL_DOSING_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 88 | Actual: ${calculation.chemicalDosingIndex}`,
  };
}
