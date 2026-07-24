import type { IEngineeringCapabilityEvidence } from "@/shared/evidence/capability-evidence-types";

import type { BoilerEfficiencyCapabilityResult } from "./index";

/**
 * Maps Boiler Efficiency capability output to Evidence Drawer format.
 * All content originates from the capability pipeline — no duplication.
 */
export function mapBoilerEfficiencyToDrawerEvidence(
  result: BoilerEfficiencyCapabilityResult,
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
    engineeringMeaning: evidence.engineeringMeaning,
    possibleCauses: recommendation.possibleCauses,
    recommendation: recommendation.recommendedAction,
    businessImpact: evidence.businessImpact,
    engineeringReference: evidence.engineeringReference,
    confidenceScore: evidence.confidence,
  };
}
