import type { IEngineeringCapabilityEvidence } from "@/shared/evidence/capability-evidence-types";

import type { SpecificGasCapabilityResult } from "./index";

/**
 * Maps Specific Gas Consumption capability output to Evidence Drawer format.
 */
export function mapSpecificGasToDrawerEvidence(
  result: SpecificGasCapabilityResult,
  equipmentName: string,
  createdAt: string
): IEngineeringCapabilityEvidence {
  const { metadata, evidence, recommendation } = result;

  return {
    source: "engineering-capability",
    id: `cap-${metadata.id}`,
    capabilityId: metadata.id,
    title: metadata.title,
    equipmentName,
    module: metadata.category,
    createdAt,
    observation: evidence.observation,
    calculationSummary: evidence.calculationSummary,
    targetComparison: evidence.targetComparison,
    engineeringMeaning: evidence.engineeringInterpretation,
    engineeringMeaningLabel: "Engineering Interpretation",
    possibleCauses: recommendation.possibleRootCauses,
    possibleCausesLabel: "Possible Root Causes",
    recommendation: recommendation.recommendedAction,
    businessImpact: evidence.businessImpact,
    fuelCostImpact: recommendation.estimatedCostSavingPlaceholder,
    engineeringReference: evidence.engineeringReference,
    confidenceScore: evidence.confidence,
  };
}
