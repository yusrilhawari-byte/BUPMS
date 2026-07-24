/**
 * Steam discipline evidence package.
 */

import { STEAM_DISCIPLINE_METADATA } from "./metadata";
import type {
  NormalizedSteamCapability,
  SteamConfidenceLevel,
  SteamCorrelationTag,
  SteamEngineeringSummary,
  SteamEvidenceSummary,
} from "./types";
import type { EngineeringContext } from "@/shared/plant-model";

export function buildSteamEvidencePackage(
  equipmentId: string,
  capabilities: NormalizedSteamCapability[],
  summary: SteamEngineeringSummary,
  correlationTags: SteamCorrelationTag[],
  confidence: number,
  confidenceLevel: SteamConfidenceLevel,
  relatedAssets: string[],
  relatedSignals: string[],
  engineeringContext: EngineeringContext | null,
  businessImpact: string,
  historicalTrend?: string
): SteamEvidenceSummary {
  const engineeringOverview = `${STEAM_DISCIPLINE_METADATA.title} evidence for ${equipmentId}. ${summary.overallSteamCondition}`;
  const capabilitySummary = capabilities
    .map((c) => `${c.title}: ${c.metricValue} ${c.metricUnit} — ${c.statusLabel} (score ${c.performanceScore})`)
    .join("; ");
  const degradedRecs = capabilities
    .filter((c) => c.signal === "degraded")
    .map((c) => c.recommendation)
    .slice(0, 5);

  return {
    engineeringOverview,
    capabilitySummary,
    engineeringFindings: [...summary.topFindings, ...correlationTags.map((t) => `${t.label}: ${t.reason}`)],
    engineeringCorrelation: correlationTags.map((t) => `${t.label} [${t.strength}]: ${t.reason}`),
    engineeringInterpretation: summary.engineeringInterpretation,
    rootCauseChain: capabilities
      .filter((c) => c.signal === "degraded")
      .map((c) => ({
        capabilityId: c.capabilityId,
        observation: c.observation,
        engineeringMeaning: c.engineeringInterpretation,
        possibleRootCause: c.possibleRootCause,
        operationalImpact: c.operationalImpact,
        businessImpact: c.operationalImpact,
        recommendation: c.recommendation,
      })),
    businessImpact,
    recommendations:
      degradedRecs.length > 0 ? degradedRecs : ["Continue routine steam monitoring."],
    confidence,
    confidenceLevel,
    engineeringReferences: [
      STEAM_DISCIPLINE_METADATA.engineeringReference,
      ...capabilities.map((c) => c.engineeringReference),
    ],
    relatedAssets,
    relatedSignals,
    engineeringContext,
    historicalTrend,
  };
}
