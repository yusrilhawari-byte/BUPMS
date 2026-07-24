/**
 * Evidence Builder — produces Correlation Evidence Package for drawer consumption.
 */

import type {
  BusinessImpact,
  CapabilityResult,
  ConfidenceResult,
  Correlation,
  CorrelationSummary,
  CorrelationEvidence,
  EngineeringRecommendation,
} from "./types";

export function buildCorrelationEvidence(
  capabilities: CapabilityResult[],
  correlations: Correlation[],
  correlationSummary: CorrelationSummary,
  confidence: ConfidenceResult,
  businessImpact: BusinessImpact,
  recommendation: EngineeringRecommendation
): CorrelationEvidence {
  const observation = [
    `Engineering correlation analysis across ${capabilities.length} capabilities`,
    `identifies ${correlationSummary.strongCorrelations} strong relationship(s)`,
    `with ${correlationSummary.degradedCapabilities} degraded signal(s).`,
    correlationSummary.summary,
  ].join(" ");

  const capabilityFindings = capabilities
    .map(
      (cap) =>
        `${cap.title}: ${cap.metricValue} ${cap.metricUnit} (${cap.status}) — ${cap.signal} signal. ${cap.observation}`
    )
    .join(" ");

  const correlationAnalysis = correlations
    .filter((c) => c.strength !== "none")
    .map(
      (c) =>
        `[${c.strength.toUpperCase()} ${c.type}] ${c.capabilityA} ↔ ${c.capabilityB}: ${c.reason}`
    )
    .join(" ");

  const engineeringMeaning = [
    `Correlated degradation across ${correlationSummary.degradedCapabilities} capabilities`,
    `indicates a systemic combustion-side issue rather than isolated sensor drift.`,
    correlationSummary.mostProbableCause,
    `Confidence of ${confidence.score}% based on ${confidence.supportingCorrelationCount} supporting correlation(s).`,
  ].join(" ");

  const engineeringReferences = capabilities
    .map((c) => c.engineeringReference)
    .filter((ref, index, arr) => arr.indexOf(ref) === index)
    .join(" · ");

  return {
    observation,
    capabilityFindings,
    correlationAnalysis:
      correlationAnalysis ||
      "No active correlations detected between evaluated capabilities.",
    engineeringMeaning,
    businessImpact: businessImpact.summary,
    recommendation: recommendation.recommendation,
    confidence: confidence.score,
    engineeringReferences,
    mostProbableCause: correlationSummary.mostProbableCause,
  };
}
