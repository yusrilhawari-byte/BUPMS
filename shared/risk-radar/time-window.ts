/**
 * Time window assignment — registry driven.
 */

import { resolveTimeWindow } from "./registry";
import type { OperationalPriorityResult } from "../operational-priority";
import type { EmergingRisk, RadarTimeWindow, RiskTimelineEntry } from "./types";

export function determineTimeWindow(
  operationalPriority: OperationalPriorityResult,
  operationalStatus: string
): { window: RadarTimeWindow; ruleId: string } {
  const top = operationalPriority.topPriority;
  return resolveTimeWindow(
    top?.priority ?? null,
    top?.category ?? null,
    operationalStatus
  );
}

export function buildRiskTimeline(
  risks: EmergingRisk[]
): RiskTimelineEntry[] {
  const windowOrder: RadarTimeWindow[] = [
    "Immediate",
    "Today",
    "Next Shift",
    "24 Hours",
    "3 Days",
    "7 Days",
    "30 Days",
  ];

  return risks
    .slice(0, 10)
    .map((r) => ({
      window: r.estimatedWindow,
      riskTitle: r.title,
      riskLevel: r.riskLevel,
      owner: r.recommendedOwner,
    }))
    .sort(
      (a, b) =>
        windowOrder.indexOf(a.window) - windowOrder.indexOf(b.window)
    );
}

export function windowToNarrative(window: RadarTimeWindow): string {
  const labels: Record<RadarTimeWindow, string> = {
    Immediate: "within the current shift (immediate)",
    Today: "today",
    "Next Shift": "next shift",
    "24 Hours": "within 24 hours",
    "3 Days": "within 3 days",
    "7 Days": "within 7 days",
    "30 Days": "within 30 days",
  };
  return labels[window] ?? window;
}
