import type { EngineeringCorrelationResult } from "@/features/engineering-correlation";
import type { ICorrelationEvidence } from "@/shared/evidence/correlation-evidence-types";

export function mapCorrelationToDrawerEvidence(
  result: EngineeringCorrelationResult,
  equipmentName: string,
  createdAt: string
): ICorrelationEvidence {
  const { evidence } = result;

  return {
    source: "engineering-correlation",
    id: "corr-boiler-house-v1",
    title: "Engineering Correlation Analysis",
    equipmentName,
    module: "boiler",
    createdAt,
    observation: evidence.observation,
    capabilityFindings: evidence.capabilityFindings,
    correlationAnalysis: evidence.correlationAnalysis,
    engineeringMeaning: evidence.engineeringMeaning,
    businessImpact: evidence.businessImpact,
    recommendation: evidence.recommendation,
    confidenceScore: evidence.confidence,
    engineeringReferences: evidence.engineeringReferences,
  };
}
