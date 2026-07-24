/**
 * Combustion discipline engineering summary.
 */

import type {
  CombustionCorrelationTag,
  CombustionEngineeringSummary,
  DisciplineHealthCategory,
  NormalizedCombustionCapability,
  RecommendationPriority,
} from "./types";

function derivePriority(
  status: DisciplineHealthCategory,
  degradedCount: number
): RecommendationPriority {
  if (status === "critical" || degradedCount >= 4) return "immediate";
  if (status === "warning" || degradedCount >= 2) return "next-shift";
  if (degradedCount >= 1) return "next-maintenance";
  return "observation";
}

export function buildCombustionEngineeringSummary(
  overallStatus: DisciplineHealthCategory,
  overallScore: number,
  capabilities: NormalizedCombustionCapability[],
  correlationTags: CombustionCorrelationTag[]
): CombustionEngineeringSummary {
  const degraded = capabilities.filter((c) => c.signal === "degraded");
  const sorted = [...capabilities].sort(
    (a, b) => a.performanceScore - b.performanceScore
  );
  const worst = sorted[0];

  const topFindings = degraded
    .slice(0, 3)
    .map((c) => `${c.title}: ${c.metricValue} ${c.metricUnit} (${c.statusLabel})`);

  const correlationFinding = correlationTags[0]?.label;
  if (correlationFinding && !topFindings.includes(correlationFinding)) {
    topFindings.unshift(correlationFinding);
  }

  const mostProbableIssue =
    correlationTags[0]?.reason ??
    worst?.engineeringInterpretation ??
    "No significant combustion degradation detected.";

  return {
    overallCondition: `Combustion discipline score ${overallScore}/100 — ${overallStatus}. ${degraded.length} of ${capabilities.length} capabilities in warning or critical band.`,
    mostProbableIssue,
    mostAffectedCapability: worst?.title ?? "None",
    engineeringInterpretation: [
      `Combustion intelligence aggregated ${capabilities.length} capabilities.`,
      degraded.length > 0
        ? `Primary degradation in ${worst?.title} (${worst?.metricValue} ${worst?.metricUnit}).`
        : "All combustion parameters within acceptable engineering bands.",
      correlationTags.length > 0
        ? `Cross-capability correlation: ${correlationTags.map((t) => t.label).join("; ")}.`
        : "No strong cross-capability correlations detected.",
    ].join(" "),
    priorityLevel: derivePriority(overallStatus, degraded.length),
    topFindings: topFindings.length > 0 ? topFindings : ["Combustion operating within targets."],
  };
}
