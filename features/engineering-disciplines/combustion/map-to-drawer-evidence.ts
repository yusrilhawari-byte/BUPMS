/**
 * Maps Combustion Intelligence result to Evidence Drawer format.
 * Uses correlation evidence contract for multi-capability aggregation.
 */

import type { ICorrelationEvidence } from "@/shared/evidence/correlation-evidence-types";

import type { CombustionIntelligenceResult } from "./types";

export function mapCombustionToDrawerEvidence(
  result: CombustionIntelligenceResult,
  equipmentName: string,
  createdAt: string
): ICorrelationEvidence {
  const { evidenceSummary, recommendationSummary, engineeringSummary } = result;

  return {
    source: "engineering-correlation",
    id: `discipline-combustion-${result.equipmentId}`,
    title: "Combustion Intelligence Analysis",
    equipmentName,
    module: "combustion",
    createdAt,
    observation: evidenceSummary.overview,
    capabilityFindings: evidenceSummary.capabilitySummary,
    correlationAnalysis: engineeringSummary.engineeringInterpretation,
    engineeringMeaning: [
      `Most probable issue: ${engineeringSummary.mostProbableIssue}`,
      `Most affected: ${engineeringSummary.mostAffectedCapability}`,
      ...evidenceSummary.findings,
    ].join(" "),
    businessImpact: result.businessImpactSummary.summary,
    recommendation: [
      recommendationSummary.primaryAction,
      ...recommendationSummary.secondaryActions,
    ].join(" "),
    confidenceScore: result.confidence,
    engineeringReferences: evidenceSummary.references.join(" · "),
  };
}
