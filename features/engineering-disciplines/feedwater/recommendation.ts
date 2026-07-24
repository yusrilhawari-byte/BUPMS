/**
 * Feedwater discipline recommendation summary.
 * Recommendations reference engineering findings.
 */

import type {
  FeedwaterEngineeringSummary,
  FeedwaterRecommendationSummary,
  NormalizedFeedwaterCapability,
} from "./types";

export function buildFeedwaterRecommendationSummary(
  summary: FeedwaterEngineeringSummary,
  capabilities: NormalizedFeedwaterCapability[]
): FeedwaterRecommendationSummary {
  const degraded = capabilities.filter((c) => c.signal === "degraded");
  const primary = degraded[0];

  const priorityMap: Record<string, string> = {
    immediate: "Immediate — within current shift",
    "next-shift": "Next Shift — high priority",
    "next-maintenance": "Next Maintenance — scheduled window",
    observation: "Observation — routine monitoring",
    "future-improvement": "Future Improvement — optimization cycle",
  };

  const primaryAction = primary
    ? `${primary.title}: ${primary.recommendation}`
    : summary.immediateRecommendedAction;

  const secondaryActions = degraded.slice(1, 3).map(
    (c) => `${c.title}: ${c.recommendation}`
  );

  const futureImprovement =
    summary.priorityLevel === "future-improvement" ||
    summary.priorityLevel === "observation"
      ? summary.preventiveRecommendation
      : degraded.length === 0
        ? "Evaluate economizer upgrade and condensate return optimization for long-term savings."
        : null;

  return {
    priority: summary.priorityLevel,
    primaryAction,
    secondaryActions,
    futureImprovement,
    inspectionPriority: summary.inspectionPriority,
    maintenancePriority: summary.maintenancePriority,
    estimatedTime:
      summary.priorityLevel === "immediate" ? "45–60 minutes" : "20–30 minutes",
  };
}
