/**
 * Feedwater executive engineering summary — deterministic engineering reasoning.
 */

import type {
  FeedwaterCorrelationTag,
  FeedwaterDisciplineStatus,
  FeedwaterEngineeringSummary,
  NormalizedFeedwaterCapability,
  RecommendationPriority,
} from "./types";

function derivePriority(
  status: FeedwaterDisciplineStatus,
  degraded: number
): RecommendationPriority {
  if (status === "critical" || degraded >= 4) return "immediate";
  if (status === "warning" || status === "attention" || degraded >= 2) return "next-shift";
  if (degraded >= 1) return "next-maintenance";
  if (status === "healthy") return "observation";
  return "future-improvement";
}

function deriveMaintenancePriority(priority: RecommendationPriority): string {
  const map: Record<RecommendationPriority, string> = {
    immediate: "Critical — address before next load change",
    "next-shift": "High — schedule within current shift",
    "next-maintenance": "Scheduled — next planned maintenance window",
    observation: "Routine — continue monitoring",
    "future-improvement": "Low — optimization opportunity",
  };
  return map[priority];
}

export function buildFeedwaterExecutiveSummary(
  overallStatus: FeedwaterDisciplineStatus,
  overallScore: number,
  overallGrade: string,
  capabilities: NormalizedFeedwaterCapability[],
  correlationTags: FeedwaterCorrelationTag[],
  businessImpactSummary: string
): FeedwaterEngineeringSummary {
  const degraded = capabilities.filter((c) => c.signal === "degraded");
  const sorted = [...capabilities].sort((a, b) => a.performanceScore - b.performanceScore);
  const worst = sorted[0];
  const priorityLevel = derivePriority(overallStatus, degraded.length);

  const topFindings = degraded
    .slice(0, 4)
    .map((c) => `${c.title}: ${c.metricValue} ${c.metricUnit} (${c.statusLabel})`);
  if (correlationTags[0] && !topFindings.includes(correlationTags[0].label)) {
    topFindings.unshift(correlationTags[0].label);
  }

  const overallFeedwaterCondition = `Feedwater discipline score ${overallScore}/100 — Grade ${overallGrade} (${overallStatus}). ${degraded.length} of ${capabilities.length} capabilities in warning band.`;
  const mostProbableEngineeringIssue =
    correlationTags[0]?.reason ??
    worst?.engineeringInterpretation ??
    "Feedwater system operating within engineering targets.";
  const highestOperationalRisk =
    worst?.operationalImpact ??
    correlationTags[0]?.label ??
    "No elevated operational risk identified.";
  const immediateRecommendedAction =
    degraded[0]?.recommendation ?? "Continue routine feedwater monitoring.";
  const preventiveRecommendation =
    degraded[1]?.recommendation ??
    "Maintain economizer cleaning schedule and condensate return integrity.";
  const engineeringInterpretation = [
    `Feedwater intelligence aggregated ${capabilities.length} capabilities from makeup to boiler entry.`,
    degraded.length > 0
      ? `Primary degradation: ${worst?.title} — ${worst?.possibleRootCause}.`
      : "All feedwater parameters within acceptable bands.",
    correlationTags.length > 0
      ? `Correlations: ${correlationTags.map((t) => t.label).join("; ")}.`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const inspectionMap: Record<RecommendationPriority, string> = {
    immediate: "Immediate — within current shift (45–60 min)",
    "next-shift": "High — next operating shift (20–30 min)",
    "next-maintenance": "Scheduled — next maintenance window",
    observation: "Routine — observation only",
    "future-improvement": "Planned — next optimization cycle",
  };

  return {
    overallFeedwaterCondition,
    mostProbableEngineeringIssue,
    highestOperationalRisk,
    immediateRecommendedAction,
    preventiveRecommendation,
    businessImpact: businessImpactSummary,
    engineeringInterpretation,
    maintenancePriority: deriveMaintenancePriority(priorityLevel),
    inspectionPriority: inspectionMap[priorityLevel],
    priorityLevel,
    topFindings:
      topFindings.length > 0 ? topFindings : ["Feedwater operating within targets."],
    overallCondition: overallFeedwaterCondition,
    mostProbableIssue: mostProbableEngineeringIssue,
    mostAffectedCapability: worst?.title ?? "None",
  };
}
