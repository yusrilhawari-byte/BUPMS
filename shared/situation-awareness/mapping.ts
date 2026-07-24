/**
 * Input normalization and downstream consumer mapping.
 */

import type {
  SituationAwarenessInput,
  SituationAwarenessResult,
  NormalizedSituationContext,
} from "./types";

export function normalizeSituationInput(
  input: SituationAwarenessInput
): NormalizedSituationContext {
  const card = input.executiveDecisionCard;
  const bh = input.boilerHealth;
  const timeline = input.timeline;
  const forecast = input.forecast ?? timeline?.forecast;
  const signals = input.signals ?? bh.signals;

  const criticalSignalCount = signals.filter(
    (s) => s.severity === "critical"
  ).length;
  const highSignalCount = signals.filter((s) => s.severity === "high").length;

  return {
    equipmentId: card.equipmentId,
    boilerName: card.boilerName,
    timestamp: card.generatedAt,
    executiveStatus: card.overallStatus,
    operationalStatus: input.operationalPriority.overallOperationalStatus,
    opportunityStatus: input.engineeringOpportunity.overallOpportunityStatus,
    healthScore: card.overallHealth,
    healthStatus: bh.healthStatus,
    trendDirection: timeline?.trend.direction ?? "stable",
    trendLabel: card.overallTrend,
    forecastStatus: forecast?.forecastStatus ?? "stable",
    forecastInterpretation: card.overallForecast,
    topPriority: card.topPriority,
    topOpportunity: card.topOpportunity,
    topRisk: card.topRisk,
    topRootCause: card.topRootCause,
    recommendedTodayAction: card.recommendedTodayAction,
    recommendedOwner: card.recommendedOwner,
    actionWindow: card.actionWindow,
    executiveHeadline: card.headline,
    executiveSummary: card.executiveSummary,
    confidence: card.overallConfidence,
    signalCount: signals.length,
    criticalSignalCount,
    highSignalCount,
    correlationFindingCount:
      input.crossDisciplineCorrelation?.findings.length ?? 0,
    requiresImmediateAction:
      card.operationalReadiness.requiresImmediateAction,
  };
}

export function mapToMissionControl(result: SituationAwarenessResult) {
  return {
    situationBanner: {
      situation: result.overallSituation,
      awarenessLevel: result.awarenessLevel,
      headline: result.executiveHeadline,
      riskLevel: result.riskLevel,
      urgency: result.urgency,
    },
    attentionBadge: {
      count: result.attentionArea.length,
      level: result.awarenessLevel,
      topArea: result.attentionArea[0]?.label ?? null,
    },
    todaysFocus: {
      action: result.todayFocus,
      shiftFocus: result.shiftFocus,
    },
    shiftStatus: {
      situation: result.overallSituation,
      stability: result.stability,
      urgency: result.urgency,
      ready: result.overallSituation === "Stable" ||
        result.overallSituation === "Stable With Opportunity" ||
        result.overallSituation === "Recovering",
    },
  };
}

export function mapToBoilerWorkspace(result: SituationAwarenessResult) {
  return {
    situationCard: {
      overallSituation: result.overallSituation,
      awarenessLevel: result.awarenessLevel,
      stability: result.stability,
      riskLevel: result.riskLevel,
      urgency: result.urgency,
      headline: result.executiveHeadline,
      confidence: result.confidence,
    },
    monitoringArea: {
      recommendedMonitoring: result.recommendedMonitoring,
      keySignals: result.keySignals,
      positiveSystems: result.positiveSystems.map((s) => s.label),
    },
    attentionList: result.attentionArea.map((a) => ({
      id: a.id,
      label: a.label,
      reason: a.reason,
      severity: a.severity,
      source: a.source,
    })),
    todaysFocus: {
      action: result.todayFocus,
      shiftFocus: result.shiftFocus,
      recommendedAttention: result.recommendedAttention,
    },
  };
}

export function mapToFleetOverview(results: SituationAwarenessResult[]) {
  return [...results]
    .sort((a, b) => {
      const situationOrder: Record<string, number> = {
        Emergency: 0,
        Critical: 1,
        "High Risk": 2,
        Degrading: 3,
        "Attention Required": 4,
        Recovering: 5,
        "Stable With Opportunity": 6,
        Stable: 7,
      };
      const awarenessOrder: Record<string, number> = {
        "VERY HIGH": 0,
        HIGH: 1,
        MEDIUM: 2,
        LOW: 3,
      };
      const sitDiff =
        (situationOrder[a.overallSituation] ?? 5) -
        (situationOrder[b.overallSituation] ?? 5);
      if (sitDiff !== 0) return sitDiff;
      return (
        (awarenessOrder[a.awarenessLevel] ?? 2) -
        (awarenessOrder[b.awarenessLevel] ?? 2)
      );
    })
    .map((r, index) => ({
      rank: index + 1,
      equipmentId: r.equipmentId,
      boilerName: r.boilerName,
      situation: r.overallSituation,
      awarenessLevel: r.awarenessLevel,
      riskLevel: r.riskLevel,
      headline: r.executiveHeadline,
      attentionCount: r.attentionArea.length,
    }));
}
