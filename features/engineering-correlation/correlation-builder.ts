/**
 * Correlation Builder — constructs engineering findings from correlations.
 */

import type {
  CapabilityResult,
  Correlation,
  CorrelationSummary,
  EngineeringFinding,
} from "./types";

export function buildEngineeringFindings(
  capabilities: CapabilityResult[],
  correlations: Correlation[]
): EngineeringFinding[] {
  const activeCorrelations = correlations.filter(
    (c) => c.strength === "strong" || c.strength === "medium"
  );

  return activeCorrelations.map((correlation) => ({
    id: `finding-${correlation.id}`,
    title: `${formatStrength(correlation.strength)} Correlation: ${capabilityTitle(capabilities, correlation.capabilityA)} ↔ ${capabilityTitle(capabilities, correlation.capabilityB)}`,
    description: correlation.reason,
    relatedCapabilities: correlation.supportingCapabilities,
    strength: correlation.strength,
  }));
}

export function buildCorrelationSummary(
  capabilities: CapabilityResult[],
  correlations: Correlation[]
): CorrelationSummary {
  const strongCorrelations = correlations.filter(
    (c) => c.strength === "strong"
  ).length;
  const degradedCapabilities = capabilities.filter(
    (c) => c.signal === "degraded"
  ).length;

  const primaryCorrelation = correlations.find(
    (c) => c.strength === "strong"
  ) ?? correlations[0];

  const mostProbableCause = primaryCorrelation
    ? primaryCorrelation.reason
    : "Insufficient correlated evidence to determine a single root cause.";

  const summary = [
    `${correlations.length} correlation(s) evaluated across ${capabilities.length} capabilities.`,
    `${strongCorrelations} strong, ${degradedCapabilities} degraded capability signal(s).`,
    primaryCorrelation
      ? `Primary relationship: ${primaryCorrelation.capabilityA} ↔ ${primaryCorrelation.capabilityB} (${primaryCorrelation.strength}).`
      : "No strong correlations detected.",
  ].join(" ");

  return {
    totalCorrelations: correlations.length,
    strongCorrelations,
    degradedCapabilities,
    mostProbableCause,
    summary,
  };
}

function capabilityTitle(
  capabilities: CapabilityResult[],
  id: string
): string {
  return capabilities.find((c) => c.capabilityId === id)?.title ?? id;
}

function formatStrength(strength: string): string {
  return strength.charAt(0).toUpperCase() + strength.slice(1);
}
