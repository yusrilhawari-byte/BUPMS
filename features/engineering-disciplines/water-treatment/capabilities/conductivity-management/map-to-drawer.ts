import type { IEngineeringCapabilityEvidence } from "@/shared/evidence/capability-evidence-types";
import type { ConductivityManagementCapabilityResult } from "./index";
export function mapConductivityManagementToDrawer(result: ConductivityManagementCapabilityResult, equipmentName: string, createdAt: string): IEngineeringCapabilityEvidence {
  const { metadata, evidence, recommendation } = result;
  return { source: "engineering-capability", id: `cap-${metadata.id}`, capabilityId: metadata.id, title: metadata.title, equipmentName, module: metadata.category, createdAt,
    observation: evidence.observation, calculationSummary: evidence.calculationSummary, targetComparison: evidence.targetComparison,
    engineeringMeaning: evidence.engineeringMeaning, possibleCauses: recommendation.possibleRootCauses, recommendation: evidence.recommendation,
    businessImpact: evidence.businessImpact, engineeringReference: evidence.engineeringReference, confidenceScore: evidence.confidence };
}
