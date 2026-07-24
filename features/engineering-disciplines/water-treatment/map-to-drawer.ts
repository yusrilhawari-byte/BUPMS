/**
 * Maps Water Treatment Intelligence result to Evidence Drawer format.
 */

import type { ICorrelationEvidence } from "@/shared/evidence/correlation-evidence-types";

import type { WaterTreatmentIntelligenceResult } from "./types";

export function mapWaterTreatmentToDrawerEvidence(
  result: WaterTreatmentIntelligenceResult,
  equipmentName: string,
  createdAt: string
): ICorrelationEvidence {
  const { evidenceSummary, recommendationSummary, engineeringSummary } = result;

  return {
    source: "engineering-correlation",
    id: `discipline-water-treatment-${result.equipmentId}`,
    title: "Water Treatment Intelligence Analysis",
    equipmentName,
    module: "water-treatment",
    createdAt,
    observation: evidenceSummary.engineeringOverview,
    capabilityFindings: evidenceSummary.capabilitySummary,
    correlationAnalysis: evidenceSummary.engineeringCorrelation.join(" "),
    engineeringMeaning: [
      `Most probable issue: ${engineeringSummary.mostProbableEngineeringIssue}`,
      `Highest risk: ${engineeringSummary.highestOperationalRisk}`,
      ...evidenceSummary.rootCauseChain.map((r) => r.observation),
    ].join(" "),
    businessImpact: result.businessImpactSummary.summary,
    recommendation: [
      recommendationSummary.primaryAction,
      ...recommendationSummary.secondaryActions,
      recommendationSummary.futureImprovement,
    ]
      .filter(Boolean)
      .join(" "),
    confidenceScore: result.confidence,
    engineeringReferences: evidenceSummary.engineeringReferences.join(" · "),
  };
}
