/**
 * Attention areas and system classification — consumes existing outputs.
 */

import { ATTENTION_AREA_LIMIT, MONITORING_LIMIT, SYSTEM_SCORE_THRESHOLDS } from "./registry";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type { EngineeringSignal } from "@/shared/signals";
import type {
  AttentionArea,
  NormalizedSituationContext,
  OverallSituation,
  SystemStatus,
} from "./types";

export function classifySystems(
  boilerHealth: BoilerHealthResult,
  trendDirection: string
): {
  criticalSystems: SystemStatus[];
  positiveSystems: SystemStatus[];
  degradingSystems: SystemStatus[];
  recoveringSystems: SystemStatus[];
} {
  const criticalSystems: SystemStatus[] = [];
  const positiveSystems: SystemStatus[] = [];
  const degradingSystems: SystemStatus[] = [];
  const recoveringSystems: SystemStatus[] = [];

  for (const disc of boilerHealth.disciplineScores) {
    const entry: SystemStatus = {
      id: disc.disciplineId,
      label: disc.title.replace(" Intelligence", ""),
      score: disc.score,
      status: disc.status,
    };

    if (
      disc.score < SYSTEM_SCORE_THRESHOLDS.critical ||
      disc.status === "critical" ||
      disc.status === "warning"
    ) {
      criticalSystems.push(entry);
    } else if (
      disc.score >= SYSTEM_SCORE_THRESHOLDS.positive &&
      (disc.status === "healthy" || disc.status === "excellent")
    ) {
      positiveSystems.push(entry);
    }

    if (
      (trendDirection === "declining" || trendDirection === "rapid-decline") &&
      (disc.status === "attention" || disc.status === "warning" || disc.score < SYSTEM_SCORE_THRESHOLDS.degrading)
    ) {
      degradingSystems.push(entry);
    }

    if (
      (trendDirection === "improving" || trendDirection === "recovered") &&
      disc.score >= SYSTEM_SCORE_THRESHOLDS.degrading
    ) {
      recoveringSystems.push(entry);
    }
  }

  return { criticalSystems, positiveSystems, degradingSystems, recoveringSystems };
}

export function buildAttentionAreas(
  context: NormalizedSituationContext,
  boilerHealth: BoilerHealthResult,
  signals: EngineeringSignal[],
  correlation?: CrossDisciplineCorrelationResult
): AttentionArea[] {
  const areas: AttentionArea[] = [];

  if (context.topPriority) {
    areas.push({
      id: "priority-top",
      label: context.topPriority,
      reason: "Top operational priority from decision layer.",
      source: "priority",
      severity: context.requiresImmediateAction ? "critical" : "high",
    });
  }

  if (context.topRootCause && context.topRootCause !== "none") {
    areas.push({
      id: "root-cause",
      label: context.topRootCause,
      reason: "Root cause identified by reasoning engine.",
      source: "health",
      severity: "high",
    });
  }

  for (const disc of boilerHealth.disciplineScores) {
    if (disc.status === "critical" || disc.status === "warning") {
      areas.push({
        id: `discipline-${disc.disciplineId}`,
        label: disc.title,
        reason: `Discipline score ${disc.score}/100 (${disc.status}).`,
        source: "health",
        severity: disc.status === "critical" ? "critical" : "high",
      });
    } else if (disc.status === "attention") {
      areas.push({
        id: `discipline-${disc.disciplineId}`,
        label: disc.title,
        reason: `Discipline requires attention at ${disc.score}/100.`,
        source: "health",
        severity: "medium",
      });
    }
  }

  for (const signal of signals.filter(
    (s) => s.severity === "critical" || s.severity === "high"
  ).slice(0, 4)) {
    areas.push({
      id: `signal-${signal.id}`,
      label: signal.title,
      reason: signal.description.slice(0, 80),
      source: "signal",
      severity: signal.severity === "critical" ? "critical" : "high",
    });
  }

  if (correlation?.findings) {
    for (const finding of correlation.findings.slice(0, 3)) {
      const severity =
        finding.priority === "immediate"
          ? "critical"
          : finding.priority === "high"
            ? "high"
            : "medium";
      areas.push({
        id: `correlation-${finding.ruleId}`,
        label: finding.title,
        reason: finding.finding.slice(0, 80),
        source: "correlation",
        severity,
      });
    }
  }

  if (
    context.forecastStatus === "degrading" ||
    context.forecastStatus === "critical-risk"
  ) {
    areas.push({
      id: "forecast-degrading",
      label: "Forecast Degradation",
      reason: context.forecastInterpretation.slice(0, 80),
      source: "forecast",
      severity: context.forecastStatus === "critical-risk" ? "critical" : "medium",
    });
  }

  const seen = new Set<string>();
  return areas
    .filter((a) => {
      if (seen.has(a.id)) return false;
      seen.add(a.id);
      return true;
    })
    .slice(0, ATTENTION_AREA_LIMIT);
}

export function buildRecommendedAttention(
  attentionAreas: AttentionArea[],
  situation: OverallSituation
): string[] {
  const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  return attentionAreas
    .sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity])
    .map((a) => `${a.label}: ${a.reason}`)
    .slice(0, 6);
}

export function buildRecommendedMonitoring(
  boilerHealth: BoilerHealthResult,
  signals: EngineeringSignal[],
  situation: OverallSituation
): string[] {
  const items: string[] = [];

  if (situation === "Degrading" || situation === "Attention Required") {
    items.push(`Monitor health trend — current ${boilerHealth.overallHealthScore}/100`);
  }

  for (const signal of signals
    .filter((s) => s.severity === "medium" || s.severity === "low")
    .slice(0, 3)) {
    items.push(`Watch ${signal.title} (${signal.signalCode})`);
  }

  const lowest = [...boilerHealth.disciplineScores].sort((a, b) => a.score - b.score)[0];
  if (lowest && lowest.score < 80) {
    items.push(`Continue monitoring ${lowest.title} (${lowest.score}/100)`);
  }

  if (situation === "Stable With Opportunity") {
    items.push("Monitor optimization opportunity execution progress");
  }

  if (items.length === 0) {
    items.push("Routine operational monitoring — no elevated watch items");
  }

  return items.slice(0, MONITORING_LIMIT);
}

export function collectKeySignals(
  executiveCard: import("../executive-decision-card").ExecutiveDecisionCard,
  signals: EngineeringSignal[]
): string[] {
  const fromCard = executiveCard.keySignals ?? [];
  const fromSignals = signals
    .slice(0, 8)
    .map((s) => s.signalCode || s.title);
  return [...new Set([...fromCard, ...fromSignals])].slice(0, 8);
}
