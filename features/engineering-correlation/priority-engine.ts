/**
 * Priority Engine — determines engineering recommendation priority.
 */

import type {
  BusinessImpact,
  CapabilityResult,
  ConfidenceResult,
  PriorityResult,
  RecommendationPriority,
} from "./types";

const SEVERITY_WEIGHT: Record<string, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

const IMPACT_SEVERITY_WEIGHT: Record<string, number> = {
  Low: 1,
  Moderate: 2,
  High: 3,
  Critical: 4,
};

function worstSeverity(
  capabilities: CapabilityResult[]
): "low" | "medium" | "high" {
  if (capabilities.some((c) => c.severity === "high")) return "high";
  if (capabilities.some((c) => c.severity === "medium")) return "medium";
  return "low";
}

function scoreToPriority(score: number): RecommendationPriority {
  if (score >= 10) return "critical";
  if (score >= 7) return "high";
  if (score >= 4) return "medium";
  return "low";
}

export function calculatePriority(
  capabilities: CapabilityResult[],
  confidence: ConfidenceResult,
  businessImpact: BusinessImpact
): PriorityResult {
  const severity = worstSeverity(capabilities);
  const severityScore = SEVERITY_WEIGHT[severity];
  const confidenceScore =
    confidence.score >= 80 ? 3 : confidence.score >= 60 ? 2 : 1;
  const impactScore =
    IMPACT_SEVERITY_WEIGHT[businessImpact.severityLabel] ?? 2;
  const capabilityScore = Math.min(capabilities.length, 3);

  const totalScore =
    severityScore + confidenceScore + impactScore + capabilityScore;
  const level = scoreToPriority(totalScore);

  const explanation = [
    `Priority ${level.toUpperCase()} based on`,
    `${severity} severity, ${confidence.score}% confidence,`,
    `${businessImpact.severityLabel} business impact,`,
    `and ${capabilities.length} contributing capability(ies).`,
  ].join(" ");

  return {
    level,
    score: totalScore,
    explanation,
    factors: {
      severity,
      confidence: confidence.score,
      businessImpactSeverity: businessImpact.severityLabel,
      capabilityCount: capabilities.length,
    },
  };
}
