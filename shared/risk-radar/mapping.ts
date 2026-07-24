/**
 * Input normalization and downstream consumer mapping.
 */

import type {
  NormalizedRiskContext,
  RiskRadarInput,
  RiskRadarResult,
} from "./types";

export function normalizeRiskInput(
  input: RiskRadarInput
): NormalizedRiskContext {
  const card = input.executiveDecisionCard;
  const situation = input.situationAwareness;
  const timeline = input.timeline;
  const forecast = input.forecast ?? timeline?.forecast;
  const signals = input.signals ?? input.boilerHealth.signals;

  return {
    equipmentId: card.equipmentId,
    boilerName: card.boilerName,
    timestamp: card.generatedAt,
    healthScore: card.overallHealth,
    healthStatus: input.boilerHealth.healthStatus,
    situation: situation.overallSituation,
    situationRisk: situation.riskLevel,
    awarenessLevel: situation.awarenessLevel,
    operationalStatus: input.operationalPriority.overallOperationalStatus,
    executiveStatus: card.overallStatus,
    trendDirection: timeline?.trend.direction ?? "stable",
    trendLabel: card.overallTrend,
    forecastStatus: forecast?.forecastStatus ?? "stable",
    forecastInterpretation: card.overallForecast,
    topPriority: card.topPriority,
    topRisk: card.topRisk,
    topRootCause: card.topRootCause,
    executiveHeadline: card.headline,
    confidence: card.overallConfidence,
    signalCount: signals.length,
    criticalSignalCount: signals.filter((s) => s.severity === "critical").length,
  };
}

export function mapToMissionControl(result: RiskRadarResult) {
  return {
    riskRadarPanel: {
      riskLevel: result.riskLevel,
      overallRisk: result.overallRisk,
      emergingCount: result.emergingRisks.length,
      confidence: result.confidence,
    },
    highestRisk: result.highestRisk
      ? {
          title: result.highestRisk.title,
          severity: result.highestRisk.severity,
          probability: result.highestRisk.probability,
          window: result.highestRisk.estimatedWindow,
          owner: result.highestRisk.recommendedOwner,
          action: result.highestRisk.recommendedAction,
        }
      : null,
    emergingRisks: result.emergingRisks.slice(0, 5).map((r) => ({
      id: r.id,
      title: r.title,
      severity: r.severity,
      probability: r.probability,
      window: r.estimatedWindow,
      score: r.emergingScore,
    })),
    riskTrend: {
      supportingTimeline: result.supportingTimeline,
      supportingForecast: result.supportingForecast,
      probability: result.probability,
    },
    riskTimeline: result.riskTimeline,
  };
}

export function mapToBoilerWorkspace(result: RiskRadarResult) {
  return {
    riskCard: {
      riskLevel: result.riskLevel,
      highestRisk: result.highestRisk?.title ?? null,
      severity: result.severity,
      probability: result.probability,
      window: result.estimatedWindow,
      narrative: result.executiveNarrative,
    },
    monitoringQueue: result.monitoringItems.map((item, index) => ({
      id: `monitor-${index}`,
      item,
      priority: index + 1,
    })),
    nextInspection: result.highestRisk
      ? {
          title: result.highestRisk.title,
          action: result.highestRisk.recommendedAction,
          owner: result.recommendedOwner,
          window: result.estimatedWindow,
        }
      : null,
    operatorChecklist: result.topFiveRisks.map((r) => ({
      id: r.id,
      check: r.recommendedAction,
      risk: r.title,
      owner: r.recommendedOwner,
    })),
  };
}

export function mapToFleetRiskRanking(results: RiskRadarResult[]) {
  const levelOrder: Record<string, number> = {
    Critical: 0,
    "Very High": 1,
    High: 2,
    Moderate: 3,
    Low: 4,
    Minimal: 5,
  };

  return [...results]
    .sort((a, b) => {
      const diff =
        (levelOrder[a.riskLevel] ?? 3) - (levelOrder[b.riskLevel] ?? 3);
      if (diff !== 0) return diff;
      return (b.highestRisk?.emergingScore ?? 0) - (a.highestRisk?.emergingScore ?? 0);
    })
    .map((r, index) => ({
      rank: index + 1,
      equipmentId: r.equipmentId,
      boilerName: r.boilerName,
      riskLevel: r.riskLevel,
      highestRisk: r.highestRisk?.title ?? null,
      emergingCount: r.emergingRisks.length,
      window: r.estimatedWindow,
    }));
}
