/**
 * Maps Feedwater Intelligence result to Evidence Drawer format.
 */

import type { ICorrelationEvidence } from "@/shared/evidence/correlation-evidence-types";

import type { FeedwaterIntelligenceResult } from "./types";

export function mapFeedwaterToDrawerEvidence(
  result: FeedwaterIntelligenceResult,
  equipmentName: string,
  createdAt: string
): ICorrelationEvidence {
  const { evidenceSummary, recommendationSummary, engineeringSummary } = result;

  return {
    source: "engineering-correlation",
    id: `discipline-feedwater-${result.equipmentId}`,
    title: "Feedwater Intelligence Analysis",
    equipmentName,
    module: "feedwater",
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
