/**
 * Engineering Capability evidence contract for Evidence Drawer consumption.
 * Capability modules map their output to this type via shared/evidence/mappers/.
 */

export type IEngineeringCapabilityEvidence = {
  source: "engineering-capability";
  id: string;
  capabilityId: string;
  title: string;
  equipmentName: string;
  module: string;
  createdAt: string;
  observation: string;
  calculationSummary: string;
  targetComparison: string;
  engineeringMeaning: string;
  engineeringMeaningLabel?: string;
  possibleCauses: string[];
  possibleCausesLabel?: string;
  recommendation: string;
  businessImpact: string;
  fuelCostImpact?: string;
  engineeringReference: string;
  confidenceScore: number;
};

export function isEngineeringCapabilityEvidence(
  evidence: unknown
): evidence is IEngineeringCapabilityEvidence {
  return (
    typeof evidence === "object" &&
    evidence !== null &&
    "source" in evidence &&
    (evidence as IEngineeringCapabilityEvidence).source ===
      "engineering-capability"
  );
}
