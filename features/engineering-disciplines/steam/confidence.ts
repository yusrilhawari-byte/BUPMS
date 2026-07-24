/**
 * Steam discipline confidence aggregation.
 */

import type { RawSteamCapabilityResults } from "./capability-runner";
import type {
  NormalizedSteamCapability,
  SteamConfidenceBreakdown,
  SteamConfidenceLevel,
  SteamCorrelationTag,
} from "./types";

const EXPECTED_CAPABILITY_COUNT = 8;

export function deriveSteamConfidenceLevel(score: number): SteamConfidenceLevel {
  if (score <= 0) return "unknown";
  if (score >= 90) return "very-high";
  if (score >= 75) return "high";
  if (score >= 55) return "medium";
  return "low";
}

function averageVariableCoverage(raw: RawSteamCapabilityResults): number {
  const caps = Object.values(raw);
  const coverages = caps.map((c) => c.calculation.variableCoverage ?? 0);
  if (coverages.length === 0) return 0;
  return Math.round(coverages.reduce((s, v) => s + v, 0) / coverages.length);
}

function validationQualityRate(raw: RawSteamCapabilityResults): number {
  const caps = Object.values(raw);
  const passed = caps.filter((c) => c.validation.allPassed).length;
  return caps.length === 0 ? 0 : Math.round((passed / caps.length) * 100);
}

function ruleConsistencyScore(
  capabilities: NormalizedSteamCapability[],
  correlationTags: SteamCorrelationTag[]
): number {
  if (correlationTags.length === 0) return 85;
  const degradedIds = new Set(
    capabilities.filter((c) => c.signal === "degraded").map((c) => c.capabilityId)
  );
  const consistent = correlationTags.filter((tag) =>
    tag.capabilities.every((id) => degradedIds.has(id) || tag.capabilities.length === 1)
  ).length;
  return Math.round((consistent / correlationTags.length) * 100);
}

export function buildSteamConfidenceBreakdown(
  capabilities: NormalizedSteamCapability[],
  raw: RawSteamCapabilityResults,
  correlationTags: SteamCorrelationTag[],
  options: {
    engineeringContextAvailable: boolean;
    historicalAvailable: boolean;
  }
): SteamConfidenceBreakdown {
  const inputCompleteness = averageVariableCoverage(raw);
  const validationQuality = validationQualityRate(raw);
  const ruleConsistency = ruleConsistencyScore(capabilities, correlationTags);
  const capabilityAvailability = Math.round(
    (capabilities.length / EXPECTED_CAPABILITY_COUNT) * 100
  );
  const engineeringContextAvailability = options.engineeringContextAvailable ? 100 : 40;
  const historicalAvailability = options.historicalAvailable ? 100 : 50;

  const overallScore = Math.round(
    inputCompleteness * 0.25 +
      validationQuality * 0.15 +
      ruleConsistency * 0.15 +
      capabilityAvailability * 0.2 +
      engineeringContextAvailability * 0.15 +
      historicalAvailability * 0.1
  );

  return {
    inputCompleteness,
    validationQuality,
    ruleConsistency,
    capabilityAvailability,
    engineeringContextAvailability,
    historicalAvailability,
    overallScore,
    level: deriveSteamConfidenceLevel(overallScore),
  };
}

export function aggregateSteamConfidence(breakdown: SteamConfidenceBreakdown): number {
  return breakdown.overallScore;
}
