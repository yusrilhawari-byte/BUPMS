/**
 * Combustion discipline recommendation summary.
 */

import type {
  CombustionEngineeringSummary,
  CombustionRecommendationSummary,
  NormalizedCombustionCapability,
} from "./types";

export function buildCombustionRecommendationSummary(
  summary: CombustionEngineeringSummary,
  capabilities: NormalizedCombustionCapability[]
): CombustionRecommendationSummary {
  const degraded = capabilities.filter((c) => c.signal === "degraded");
  const primary = degraded[0];

  const primaryAction = primary
    ? `${primary.recommendation}`
    : "Continue routine combustion monitoring — no immediate action required.";

  const secondaryActions = degraded
    .slice(1, 4)
    .map((c) => `${c.title}: ${c.recommendation}`);

  const inspectionMap: Record<string, string> = {
    immediate: "Immediate — within current shift",
    "next-shift": "High — next operating shift",
    "next-maintenance": "Scheduled — next maintenance window",
    observation: "Routine — observation only",
  };

  return {
    priority: summary.priorityLevel,
    primaryAction,
    secondaryActions,
    inspectionPriority: inspectionMap[summary.priorityLevel],
    estimatedTime:
      summary.priorityLevel === "immediate"
        ? "30–60 minutes (combustion adjustment)"
        : "15–30 minutes (monitoring)",
  };
}
