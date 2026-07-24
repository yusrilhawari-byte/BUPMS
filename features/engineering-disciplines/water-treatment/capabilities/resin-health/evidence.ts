import type { ResinHealthCalculationResult } from "./formula";
import { RESIN_HEALTH_METADATA } from "./metadata";
import type { ResinHealthVariables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type ResinHealthEvidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function buildResinHealthEvidence(variables: ResinHealthVariables, calculation: ResinHealthCalculationResult): ResinHealthEvidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: `${RESIN_HEALTH_METADATA.title}: ${calculation.resinHealthIndex} ${RESIN_HEALTH_METADATA.unit}. Status: ${calculation.statusLabel}.`,
    engineeringMeaning: "Resin exhaustion, fouling, or channeling reduces treated water quality and softener capacity.",
    possibleRootCause: "Resin exhaustion, iron fouling, oxidation, or channeling.",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "Inspect resin bed and schedule regeneration or resin replacement.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: `${RESIN_HEALTH_METADATA.engineeringReference}`,
    confidence: conf, targetComparison: `Target: 88 | Actual: ${calculation.resinHealthIndex}`,
  };
}
