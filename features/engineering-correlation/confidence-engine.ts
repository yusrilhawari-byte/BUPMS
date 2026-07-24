/**
 * Confidence Engine — data-driven engineering confidence calculation.
 * Never hardcoded inside UI components.
 */

import type {
  CapabilityResult,
  ConfidenceResult,
  Correlation,
} from "./types";

const CONFIDENCE_BY_SUPPORTING_COUNT: Record<number, number> = {
  0: 40,
  1: 60,
  2: 80,
  3: 95,
};

function countSupportingCorrelations(correlations: Correlation[]): number {
  return correlations.filter(
    (c) => c.strength === "strong" || c.strength === "medium"
  ).length;
}

function countDegradedCapabilities(capabilities: CapabilityResult[]): number {
  return capabilities.filter((c) => c.signal === "degraded").length;
}

export function calculateConfidence(
  capabilities: CapabilityResult[],
  correlations: Correlation[]
): ConfidenceResult {
  const supportingCorrelationCount = countSupportingCorrelations(correlations);
  const degradedCount = countDegradedCapabilities(capabilities);

  const supportingCapabilityCount = Math.max(
    supportingCorrelationCount,
    degradedCount > 1 ? degradedCount : supportingCorrelationCount
  );

  const cappedCount = Math.min(supportingCapabilityCount, 3);
  const score =
    CONFIDENCE_BY_SUPPORTING_COUNT[cappedCount] ??
    CONFIDENCE_BY_SUPPORTING_COUNT[3];

  const explanation = [
    `${supportingCorrelationCount} supporting correlation(s) detected`,
    `across ${capabilities.length} capability output(s).`,
    supportingCapabilityCount === 1
      ? "Single supporting evidence — moderate confidence."
      : supportingCapabilityCount === 2
        ? "Two supporting capabilities — high confidence."
        : supportingCapabilityCount >= 3
          ? "Three or more supporting capabilities — very high confidence."
          : "Limited supporting evidence — low confidence.",
  ].join(" ");

  return {
    score,
    supportingCapabilityCount,
    supportingCorrelationCount,
    explanation,
  };
}
