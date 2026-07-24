import type { IEngineeringCapabilityEvidence } from "@/shared/evidence/capability-evidence-types";
import type { GasMeasurementCapabilityResult } from "./index";

export function mapGasMeasurementToDrawerEvidence(
  result: GasMeasurementCapabilityResult
): IEngineeringCapabilityEvidence {
  return {
    source: "engineering-capability",
    id: `gas-measurement-${Date.now()}`,
    capabilityId: result.metadata.id,
    title: result.metadata.title,
    equipmentName: "Boiler #1",
    module: "engineering-gas-measurement",
    createdAt: new Date().toISOString(),
    observation: result.evidence.observation,
    calculationSummary: result.evidence.calculationSummary,
    targetComparison: result.evidence.evidenceChainSummary,
    engineeringMeaning: result.evidence.engineeringInterpretation,
    possibleCauses: result.calculation.validationWarnings,
    recommendation: result.recommendation.recommendedAction,
    businessImpact: result.evidence.businessImpact,
    engineeringReference: result.evidence.engineeringReference,
    confidenceScore: result.evidence.confidence,
  };
}
