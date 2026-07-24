/**
 * Feedwater discipline confidence aggregation.
 * Factors: input completeness, validation, rules, capabilities, context, history.
 */

import type { RawFeedwaterCapabilityResults } from "./capability-runner";
import type {
  FeedwaterConfidenceBreakdown,
  FeedwaterConfidenceLevel,
  FeedwaterCorrelationTag,
  NormalizedFeedwaterCapability,
} from "./types";

const EXPECTED_CAPABILITY_COUNT = 8;

export function deriveFeedwaterConfidenceLevel(score: number): FeedwaterConfidenceLevel {
  if (score <= 0) return "unknown";
  if (score >= 90) return "very-high";
  if (score >= 75) return "high";
  if (score >= 55) return "medium";
  return "low";
}

function averageVariableCoverage(raw: RawFeedwaterCapabilityResults): number {
  const caps = Object.values(raw);
  const coverages = caps.map((c) => c.calculation.variableCoverage ?? 0);
  if (coverages.length === 0) return 0;
  return Math.round(coverages.reduce((s, v) => s + v, 0) / coverages.length);
}

function validationSuccessRate(raw: RawFeedwaterCapabilityResults): number {
  const caps = Object.values(raw);
  const passed = caps.filter((c) => c.validation.allPassed).length;
  return caps.length === 0 ? 0 : Math.round((passed / caps.length) * 100);
}

function ruleConsistencyScore(
  capabilities: NormalizedFeedwaterCapability[],
  correlationTags: FeedwaterCorrelationTag[]
): number {
  if (correlationTags.length === 0) return 85;
  const degradedIds = new Set(
    capabilities.filter((c) => c.signal === "degraded").map((c) => c.capabilityId)
  );
  const consistent = correlationTags.filter((tag) =>
    tag.capabilities.every((id) => degradedIds.has(id))
  ).length;
  return Math.round((consistent / correlationTags.length) * 100);
}

export function buildFeedwaterConfidenceBreakdown(
  capabilities: NormalizedFeedwaterCapability[],
  raw: RawFeedwaterCapabilityResults,
  correlationTags: FeedwaterCorrelationTag[],
  options: {
    engineeringContextAvailable: boolean;
    historicalAvailable: boolean;
  }
): FeedwaterConfidenceBreakdown {
  const inputCompleteness = averageVariableCoverage(raw);
  const validationSuccess = validationSuccessRate(raw);
  const ruleConsistency = ruleConsistencyScore(capabilities, correlationTags);
  const capabilityAvailability = Math.round(
    (capabilities.length / EXPECTED_CAPABILITY_COUNT) * 100
  );
  const engineeringContextAvailability = options.engineeringContextAvailable ? 100 : 40;
  const historicalAvailability = options.historicalAvailable ? 100 : 50;

  const overallScore = Math.round(
    inputCompleteness * 0.25 +
      validationSuccess * 0.15 +
      ruleConsistency * 0.15 +
      capabilityAvailability * 0.2 +
      engineeringContextAvailability * 0.15 +
      historicalAvailability * 0.1
  );

  return {
    inputCompleteness,
    validationSuccess,
    ruleConsistency,
    capabilityAvailability,
    engineeringContextAvailability,
    historicalAvailability,
    overallScore,
    level: deriveFeedwaterConfidenceLevel(overallScore),
  };
}

export function aggregateFeedwaterConfidence(
  breakdown: FeedwaterConfidenceBreakdown
): number {
  return breakdown.overallScore;
}
