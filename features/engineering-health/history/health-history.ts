/**
 * Health history builder — derives historical entries from BoilerHealthResult.
 * Simulation dataset aligned with combustion degradation narrative.
 */

import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import {
  deriveHealthGrade,
  deriveHealthStatus,
} from "@/features/engineering-health/boiler-health/scoring";

import type { HealthHistoryEntry } from "./types";

function hoursAgo(baseDate: Date, hours: number): string {
  const d = new Date(baseDate.getTime() - hours * 60 * 60 * 1000);
  return d.toISOString();
}

function formatPointLabel(baseDate: Date, hours: number): string {
  const d = new Date(baseDate.getTime() - hours * 60 * 60 * 1000);
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Deterministic score trajectory — declining combustion health over 7 days. */
const SCORE_TRAJECTORY: { hoursAgo: number; scoreOffset: number }[] = [
  { hoursAgo: 0, scoreOffset: 0 },
  { hoursAgo: 4, scoreOffset: 0 },
  { hoursAgo: 8, scoreOffset: -1 },
  { hoursAgo: 12, scoreOffset: -1 },
  { hoursAgo: 24, scoreOffset: -2 },
  { hoursAgo: 48, scoreOffset: -3 },
  { hoursAgo: 72, scoreOffset: -4 },
  { hoursAgo: 96, scoreOffset: -4 },
  { hoursAgo: 120, scoreOffset: -5 },
  { hoursAgo: 144, scoreOffset: -5 },
  { hoursAgo: 168, scoreOffset: -6 },
  { hoursAgo: 336, scoreOffset: -7 },
  { hoursAgo: 504, scoreOffset: -8 },
  { hoursAgo: 720, scoreOffset: -8 },
  { hoursAgo: 1440, scoreOffset: -9 },
  { hoursAgo: 2160, scoreOffset: -10 },
];

function buildHistoricalFinding(
  current: BoilerHealthResult,
  score: number
): string {
  if (score >= current.overallHealthScore + 3) {
    return "Combustion operating within engineering targets.";
  }
  if (score >= current.overallHealthScore) {
    return current.topFindings[0] ?? "Minor combustion deviation detected.";
  }
  return current.topFindings[0] ?? current.executiveSummary.primaryDegradation;
}

export function buildHealthHistoryFromResult(
  current: BoilerHealthResult
): HealthHistoryEntry[] {
  const baseDate = new Date(current.timestamp);
  const entries: HealthHistoryEntry[] = [];

  for (const point of SCORE_TRAJECTORY) {
    const healthScore = Math.min(
      100,
      Math.max(40, current.overallHealthScore - point.scoreOffset)
    );
    const healthStatus = deriveHealthStatus(healthScore);
    const healthGrade = deriveHealthGrade(healthScore);

    entries.push({
      timestamp: hoursAgo(baseDate, point.hoursAgo),
      healthScore,
      healthGrade,
      healthStatus,
      topFinding: buildHistoricalFinding(current, healthScore),
      topAction:
        healthScore < current.overallHealthScore
          ? current.priorityActions[0]?.action ??
            current.executiveSummary.recommendedFocus
          : "Continue routine monitoring.",
      disciplineScores: current.disciplineScores.map((d) => ({
        ...d,
        score: Math.min(100, Math.max(40, d.score - point.scoreOffset)),
        status: deriveHealthStatus(
          Math.min(100, Math.max(40, d.score - point.scoreOffset))
        ),
      })),
      confidence: Math.max(60, current.confidenceScore - Math.floor(point.scoreOffset / 2)),
      businessImpactSummary: current.businessImpactSummary,
    });
  }

  return entries.sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
}

export function getHistoryPointLabel(
  timestamp: string,
  baseDate: Date
): string {
  const hours =
    (baseDate.getTime() - new Date(timestamp).getTime()) / (1000 * 60 * 60);
  return formatPointLabel(baseDate, hours);
}
