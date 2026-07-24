/**
 * Engineering Correlation evidence contract for Evidence Drawer consumption.
 */

export type ICorrelationEvidence = {
  source: "engineering-correlation";
  id: string;
  title: string;
  equipmentName: string;
  module: string;
  createdAt: string;
  observation: string;
  capabilityFindings: string;
  correlationAnalysis: string;
  engineeringMeaning: string;
  businessImpact: string;
  recommendation: string;
  confidenceScore: number;
  engineeringReferences: string;
};

export function isCorrelationEvidence(
  evidence: unknown
): evidence is ICorrelationEvidence {
  return (
    typeof evidence === "object" &&
    evidence !== null &&
    "source" in evidence &&
    (evidence as ICorrelationEvidence).source === "engineering-correlation"
  );
}
