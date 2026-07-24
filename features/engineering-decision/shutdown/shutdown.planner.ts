import type {
  EngineeringDecision,
  ShutdownPlanItem,
} from "@/features/engineering-decision/types/decision.types";

/** Groups shutdown-required decisions into a shutdown plan. */
export function buildShutdownPlan(decisions: EngineeringDecision[]): ShutdownPlanItem[] {
  const shutdownDecisions = decisions.filter((d) => d.shutdownRequired);

  if (shutdownDecisions.length === 0) return [];

  const byWindow = new Map<string, EngineeringDecision[]>();

  for (const decision of shutdownDecisions) {
    const window = decision.implementationWindow;
    const group = byWindow.get(window) ?? [];
    group.push(decision);
    byWindow.set(window, group);
  }

  return Array.from(byWindow.entries()).map(([window, items]) => ({
    equipment: items.map((d) => d.recommendationReference).join(", ") || "Boiler Plant",
    window,
    duration: estimateShutdownDuration(items),
    decisionCodes: items.map((d) => d.code),
  }));
}

/** Estimates total shutdown duration from grouped decisions. */
function estimateShutdownDuration(decisions: EngineeringDecision[]): string {
  const hasHigh = decisions.some((d) => d.implementationDifficulty === "high");
  const hasMedium = decisions.some((d) => d.implementationDifficulty === "medium");

  if (hasHigh) return "3–5 days";
  if (hasMedium) return "1–2 days";
  return "4–8 hours";
}

/** Checks if any decision requires emergency shutdown. */
export function requiresEmergencyShutdown(decisions: EngineeringDecision[]): boolean {
  return decisions.some(
    (d) => d.shutdownRequired && d.urgency === "IMMEDIATE" && d.priority === "CRITICAL"
  );
}

export const shutdownPlanner = {
  build: buildShutdownPlan,
  requiresEmergency: requiresEmergencyShutdown,
};
