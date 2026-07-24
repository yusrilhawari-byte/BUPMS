/**
 * Water Treatment executive engineering summary.
 */

import type {
  NormalizedWaterTreatmentCapability,
  RecommendationPriority,
  WaterTreatmentCorrelationTag,
  WaterTreatmentDisciplineStatus,
  WaterTreatmentEngineeringSummary,
} from "./types";

function derivePriority(
  status: WaterTreatmentDisciplineStatus,
  degraded: number
): RecommendationPriority {
  if (status === "critical" || degraded >= 5) return "immediate";
  if (status === "warning" || status === "attention" || degraded >= 3) {
    return "next-shift";
  }
  if (degraded >= 1) return "next-maintenance";
  if (status === "healthy") return "observation";
  return "future-improvement";
}

export function buildWaterTreatmentExecutiveSummary(
  overallStatus: WaterTreatmentDisciplineStatus,
  overallScore: number,
  overallGrade: string,
  capabilities: NormalizedWaterTreatmentCapability[],
  correlationTags: WaterTreatmentCorrelationTag[],
  businessImpactSummary: string
): WaterTreatmentEngineeringSummary {
  const degraded = capabilities.filter((c) => c.signal === "degraded");
  const sorted = [...capabilities].sort(
    (a, b) => a.performanceScore - b.performanceScore
  );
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

  const inspectionMap: Record<RecommendationPriority, string> = {
    immediate: "Immediate — hardness, conductivity, and deaerator inspection",
    "next-shift": "Next shift — softener and chemical program review",
    "next-maintenance": "Planned — resin and blowdown system inspection",
    observation: "Routine — analyzer calibration check",
    "future-improvement": "Optional — water efficiency optimization",
  };

  return {
    overallWaterTreatmentCondition: `Water treatment discipline score ${overallScore}/100 — Grade ${overallGrade} (${overallStatus}). ${degraded.length} of ${capabilities.length} capabilities in warning band.`,
    mostProbableEngineeringIssue:
      correlationTags[0]?.reason ??
      worst?.engineeringInterpretation ??
      "Water treatment system operating within engineering targets.",
    highestOperationalRisk:
      worst?.operationalImpact ??
      correlationTags[0]?.label ??
      "No elevated operational risk identified.",
    immediateAction:
      degraded[0]?.recommendation ?? "Continue routine water treatment monitoring.",
    preventiveAction:
      degraded[1]?.recommendation ??
      "Maintain softener regeneration schedule and chemical program review.",
    maintenanceRecommendation: maintenanceMap[priorityLevel],
    businessImpact: businessImpactSummary,
    engineeringInterpretation: [
      `Water treatment intelligence aggregated ${capabilities.length} capabilities across softening, chemistry, blowdown, and deaeration.`,
      degraded.length > 0
        ? `Primary degradation: ${worst?.title} — ${worst?.possibleRootCause}.`
        : "All water treatment parameters within acceptable bands.",
      correlationTags.length > 0
        ? `Correlations: ${correlationTags.map((t) => t.label).join("; ")}.`
        : "",
    ]
      .filter(Boolean)
      .join(" "),
    priorityLevel,
    topFindings:
      topFindings.length > 0
        ? topFindings
        : ["Water treatment operating within targets."],
    mostAffectedCapability: worst?.title ?? "None",
    inspectionPriority: inspectionMap[priorityLevel],
    maintenancePriority: maintenanceMap[priorityLevel],
  };
}
