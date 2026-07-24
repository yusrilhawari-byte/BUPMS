/**
 * Feedwater discipline evidence package — executive engineering evidence.
 */

import { FEEDWATER_DISCIPLINE_METADATA } from "./metadata";
import type {
  FeedwaterConfidenceLevel,
  FeedwaterCorrelationTag,
  FeedwaterEngineeringSummary,
  FeedwaterEvidenceSummary,
  NormalizedFeedwaterCapability,
} from "./types";
import type { EngineeringContext } from "@/shared/plant-model";

export function buildFeedwaterEvidencePackage(
  equipmentId: string,
  capabilities: NormalizedFeedwaterCapability[],
  summary: FeedwaterEngineeringSummary,
  correlationTags: FeedwaterCorrelationTag[],
  confidence: number,
  confidenceLevel: FeedwaterConfidenceLevel,
  relatedAssets: string[],
  relatedSignals: string[],
  engineeringContext: EngineeringContext | null,
  businessImpact: string,
  historicalTrend?: string
): FeedwaterEvidenceSummary {
  const engineeringOverview = `${FEEDWATER_DISCIPLINE_METADATA.title} evidence for ${equipmentId}. ${summary.overallFeedwaterCondition}`;
  const capabilitySummary = capabilities
    .map(
      (c) =>
        `${c.title}: ${c.metricValue} ${c.metricUnit} — ${c.statusLabel} (score ${c.performanceScore})`
    )
    .join("; ");
  const engineeringFindings = [
    ...summary.topFindings,
    ...correlationTags.map((t) => `${t.label}: ${t.reason}`),
  ];
  const engineeringCorrelation = correlationTags.map(
    (t) => `${t.label} [${t.strength}]: ${t.reason}`
  );
  const rootCauseChain = capabilities
    .filter((c) => c.signal === "degraded")
    .map((c) => ({
      capabilityId: c.capabilityId,
      observation: c.observation,
      engineeringMeaning: c.engineeringInterpretation,
      possibleRootCause: c.possibleRootCause,
      operationalImpact: c.operationalImpact,
      businessImpact: c.operationalImpact,
      recommendation: c.recommendation,
    }));
  const recommendations = capabilities
    .filter((c) => c.signal === "degraded")
    .map((c) => c.recommendation)
    .slice(0, 5);
  const engineeringReferences = [
    FEEDWATER_DISCIPLINE_METADATA.engineeringReference,
    ...capabilities.map((c) => c.engineeringReference),
  ];

  return {
    engineeringOverview,
    capabilitySummary,
    engineeringFindings,
    engineeringCorrelation,
    engineeringInterpretation: summary.engineeringInterpretation,
    rootCauseChain,
    businessImpact,
    recommendations:
      recommendations.length > 0
        ? recommendations
        : ["Continue routine feedwater monitoring."],
    confidence,
    confidenceLevel,
    engineeringReferences,
    relatedAssets,
    relatedSignals,
    engineeringContext,
    historicalTrend,
    overview: engineeringOverview,
    findings: engineeringFindings,
    interpretation: summary.engineeringInterpretation,
    references: engineeringReferences,
  };
}
