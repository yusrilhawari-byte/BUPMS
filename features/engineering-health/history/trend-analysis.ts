/**
 * Trend analysis engine — rule-based, no AI.
 */

import { TREND_THRESHOLDS } from "./registry";
import type { HealthHistoryEntry, TrendAnalysis, TrendDirection } from "./types";

function deriveTrendDirection(delta: number): TrendDirection {
  const {
    rapidDeclineDelta,
    decliningDelta,
    improvingDelta,
    recoveredMinDelta,
    stableBand,
  } = TREND_THRESHOLDS;

  if (delta <= rapidDeclineDelta) return "rapid-decline";
  if (delta <= decliningDelta) return "declining";
  if (delta >= recoveredMinDelta) return "recovered";
  if (delta >= improvingDelta) return "improving";
  if (Math.abs(delta) <= stableBand) return "stable";
  return delta > 0 ? "improving" : "declining";
}

export function analyzeHealthTrend(
  entries: HealthHistoryEntry[],
  periodLabel: string
): TrendAnalysis {
  if (entries.length < 2) {
    return {
      direction: "unknown",
      delta: 0,
      deltaPercent: 0,
      interpretation: "Insufficient history for trend analysis.",
      periodLabel,
    };
  }

  const first = entries[0];
  const last = entries[entries.length - 1];
  const delta = last.healthScore - first.healthScore;
  const deltaPercent =
    first.healthScore > 0
      ? Math.round((delta / first.healthScore) * 1000) / 10
      : 0;
  const direction = deriveTrendDirection(delta);

  const interpretation = buildTrendInterpretation(
    direction,
    delta,
    first.healthScore,
    last.healthScore,
    periodLabel
  );

  return { direction, delta, deltaPercent, interpretation, periodLabel };
}

function buildTrendInterpretation(
  direction: TrendDirection,
  delta: number,
  startScore: number,
  endScore: number,
  periodLabel: string
): string {
  const deltaLabel = delta >= 0 ? `+${delta}` : `${delta}`;

  switch (direction) {
    case "rapid-decline":
      return `Health score declined rapidly (${deltaLabel} points) over ${periodLabel} — from ${startScore} to ${endScore}. Immediate engineering review recommended.`;
    case "declining":
      return `Health score is declining (${deltaLabel} points) over ${periodLabel} — from ${startScore} to ${endScore}. Combustion-side degradation trend confirmed.`;
    case "improving":
      return `Health score is improving (${deltaLabel} points) over ${periodLabel} — from ${startScore} to ${endScore}.`;
    case "recovered":
      return `Health score recovered significantly (${deltaLabel} points) over ${periodLabel} — from ${startScore} to ${endScore}.`;
    case "stable":
      return `Health score stable over ${periodLabel} — ${endScore}/100 with minor variation.`;
    default:
      return `Trend analysis inconclusive for ${periodLabel}.`;
  }
}
