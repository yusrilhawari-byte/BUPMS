/**
 * Water Treatment recommendation summary builder.
 */

import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentEngineeringSummary,
  WaterTreatmentRecommendationSummary,
} from "./types";

const PRIORITY_LABELS: Record<string, string> = {
  immediate: "Immediate",
  "next-shift": "Next Shift",
  "next-maintenance": "Next Maintenance",
  observation: "Observation",
  "future-improvement": "Future Improvement",
};

export function buildWaterTreatmentRecommendationSummary(
  summary: WaterTreatmentEngineeringSummary,
  capabilities: NormalizedWaterTreatmentCapability[]
): WaterTreatmentRecommendationSummary {
  const degraded = capabilities.filter((c) => c.signal === "degraded");
  const secondary = degraded.slice(1, 4).map((c) => `${c.title}: ${c.recommendation}`);

  return {
    priority: summary.priorityLevel,
    primaryAction: summary.immediateAction,
    secondaryActions:
      secondary.length > 0
        ? secondary
        : [summary.preventiveAction],
    futureImprovement:
      summary.priorityLevel === "future-improvement"
        ? "Optimize cycles of concentration and condensate recovery."
        : null,
    inspectionPriority: `${PRIORITY_LABELS[summary.priorityLevel] ?? "Observation"} — ${summary.inspectionPriority}`,
    maintenancePriority: `${PRIORITY_LABELS[summary.priorityLevel] ?? "Observation"} — ${summary.maintenancePriority}`,
    estimatedTime: summary.priorityLevel === "immediate" ? "1–2 hours" : "30–60 minutes",
  };
}
