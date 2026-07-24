/**
 * Recommendation priority levels and execution categories.
 */

export const RECOMMENDATION_PRIORITY_LEVELS = [
  "immediate",
  "current-shift",
  "today",
  "next-shift",
  "this-week",
  "maintenance",
  "shutdown",
  "observation",
  "future-improvement",
] as const;

export type RecommendationExecutionCategory =
  (typeof RECOMMENDATION_PRIORITY_LEVELS)[number];

export const RECOMMENDATION_PRIORITY_LABELS: Record<
  RecommendationExecutionCategory,
  string
> = {
  immediate: "Immediate",
  "current-shift": "Current Shift",
  today: "Today",
  "next-shift": "Next Shift",
  "this-week": "This Week",
  maintenance: "Maintenance",
  shutdown: "Shutdown",
  observation: "Observation",
  "future-improvement": "Future Improvement",
};

/** Numeric urgency — lower index = higher urgency. */
export const RECOMMENDATION_PRIORITY_ORDER: RecommendationExecutionCategory[] = [
  "immediate",
  "current-shift",
  "today",
  "next-shift",
  "this-week",
  "maintenance",
  "shutdown",
  "observation",
  "future-improvement",
];

/** Maps legacy discipline priority strings to execution categories. */
export function mapDisciplinePriorityToCategory(
  priority: string
): RecommendationExecutionCategory {
  const map: Record<string, RecommendationExecutionCategory> = {
    immediate: "immediate",
    "next-shift": "next-shift",
    "next-maintenance": "maintenance",
    observation: "observation",
    "future-improvement": "future-improvement",
    "current-shift": "current-shift",
    today: "today",
    "this-week": "this-week",
    shutdown: "shutdown",
    maintenance: "maintenance",
  };
  return map[priority] ?? "observation";
}

export function comparePriority(
  a: RecommendationExecutionCategory,
  b: RecommendationExecutionCategory
): number {
  return (
    RECOMMENDATION_PRIORITY_ORDER.indexOf(a) -
    RECOMMENDATION_PRIORITY_ORDER.indexOf(b)
  );
}

export function isImmediatePriority(
  category: RecommendationExecutionCategory
): boolean {
  return (
    category === "immediate" ||
    category === "current-shift" ||
    category === "today"
  );
}

export function isMaintenancePriority(
  category: RecommendationExecutionCategory
): boolean {
  return (
    category === "maintenance" ||
    category === "shutdown" ||
    category === "this-week"
  );
}
