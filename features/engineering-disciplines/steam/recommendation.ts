/**
 * Steam discipline recommendation summary.
 */

import type {
  NormalizedSteamCapability,
  SteamEngineeringSummary,
  SteamRecommendationSummary,
} from "./types";

export function buildSteamRecommendationSummary(
  summary: SteamEngineeringSummary,
  capabilities: NormalizedSteamCapability[]
): SteamRecommendationSummary {
  const degraded = capabilities.filter((c) => c.signal === "degraded");
  const primary = degraded[0];

  const priorityMap: Record<string, string> = {
    immediate: "Immediate — within current shift",
    "next-shift": "Next Shift — high priority",
    "next-maintenance": "Next Maintenance — scheduled window",
    observation: "Observation — routine monitoring",
    "future-improvement": "Future Improvement — optimization cycle",
  };

  return {
    priority: summary.priorityLevel,
    primaryAction: primary ? `${primary.title}: ${primary.recommendation}` : summary.immediateAction,
    secondaryActions: degraded.slice(1, 3).map((c) => `${c.title}: ${c.recommendation}`),
    futureImprovement:
      summary.priorityLevel === "future-improvement" || summary.priorityLevel === "observation"
        ? summary.preventiveAction
        : degraded.length === 0
          ? "Evaluate steam distribution optimization and flash recovery upgrade."
          : null,
    inspectionPriority: priorityMap[summary.priorityLevel],
    maintenancePriority: summary.maintenanceRecommendation,
    estimatedTime: summary.priorityLevel === "immediate" ? "45–60 minutes" : "20–30 minutes",
  };
}
