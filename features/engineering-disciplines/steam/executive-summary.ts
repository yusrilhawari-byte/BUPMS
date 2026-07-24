/**
 * Steam executive engineering summary.
 */

import type {
  NormalizedSteamCapability,
  RecommendationPriority,
  SteamCorrelationTag,
  SteamDisciplineStatus,
  SteamEngineeringSummary,
} from "./types";

function derivePriority(status: SteamDisciplineStatus, degraded: number): RecommendationPriority {
  if (status === "critical" || degraded >= 4) return "immediate";
  if (status === "warning" || status === "attention" || degraded >= 2) return "next-shift";
  if (degraded >= 1) return "next-maintenance";
  if (status === "healthy") return "observation";
  return "future-improvement";
}

export function buildSteamExecutiveSummary(
  overallStatus: SteamDisciplineStatus,
  overallScore: number,
  overallGrade: string,
  capabilities: NormalizedSteamCapability[],
  correlationTags: SteamCorrelationTag[],
  businessImpactSummary: string
): SteamEngineeringSummary {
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

  const maintenanceMap: Record<RecommendationPriority, string> = {
    immediate: "Critical — address before next load change",
    "next-shift": "High — schedule within current shift",
    "next-maintenance": "Scheduled — next planned maintenance window",
    observation: "Routine — continue monitoring",
    "future-improvement": "Low — optimization opportunity",
  };

  return {
    overallSteamCondition: `Steam discipline score ${overallScore}/100 — Grade ${overallGrade} (${overallStatus}). ${degraded.length} of ${capabilities.length} capabilities in warning band.`,
    mostProbableEngineeringIssue:
      correlationTags[0]?.reason ?? worst?.engineeringInterpretation ?? "Steam system operating within engineering targets.",
    highestOperationalRisk: worst?.operationalImpact ?? correlationTags[0]?.label ?? "No elevated operational risk identified.",
    immediateAction: degraded[0]?.recommendation ?? "Continue routine steam monitoring.",
    preventiveAction: degraded[1]?.recommendation ?? "Maintain steam trap inspection and header pressure control.",
    maintenanceRecommendation: maintenanceMap[priorityLevel],
    businessImpact: businessImpactSummary,
    engineeringInterpretation: [
      `Steam intelligence aggregated ${capabilities.length} capabilities across generation, distribution, and utilization.`,
      degraded.length > 0 ? `Primary degradation: ${worst?.title} — ${worst?.possibleRootCause}.` : "All steam parameters within acceptable bands.",
      correlationTags.length > 0 ? `Correlations: ${correlationTags.map((t) => t.label).join("; ")}.` : "",
    ].filter(Boolean).join(" "),
    priorityLevel,
    topFindings: topFindings.length > 0 ? topFindings : ["Steam operating within targets."],
    mostAffectedCapability: worst?.title ?? "None",
  };
}
