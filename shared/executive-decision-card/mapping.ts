/**
 * Input normalization and downstream consumer mapping.
 */

import type {
  ExecutiveDecisionCard,
  ExecutiveDecisionCardInput,
  NormalizedExecutiveContext,
} from "./types";
import { mapTrendLabel } from "./executive-status";

export function normalizeExecutiveInput(
  input: ExecutiveDecisionCardInput
): NormalizedExecutiveContext {
  const bh = input.boilerHealth;
  const timeline = input.timeline;
  const forecast = input.forecast ?? timeline?.forecast;

  return {
    equipmentId: bh.equipmentId,
    boilerName: bh.boilerName,
    timestamp: bh.timestamp,
    healthScore: bh.overallHealthScore,
    healthStatus: bh.healthStatus,
    healthGrade: bh.healthGrade,
    healthConfidence: bh.confidenceScore,
    operationalStatus: input.operationalPriority.overallOperationalStatus,
    opportunityStatus: input.engineeringOpportunity.overallOpportunityStatus,
    trendDirection: timeline?.trend.direction ?? "stable",
    trendLabel: mapTrendLabel(
      timeline?.trend.direction ?? "stable",
      timeline?.summary.trendLabel ?? "stable trend"
    ),
    forecastStatus: forecast?.forecastStatus ?? "stable",
    forecastInterpretation:
      forecast?.interpretation ?? timeline?.summary.headline ?? "Stable forecast",
    rootCause: input.rootCauseReasoning?.overallRootCause ?? "none",
    highestRiskCategory: bh.highestRisk.category,
    highestRiskLevel: bh.highestRisk.level,
    businessImpactSummary: bh.businessImpactSummary.summary,
    signalCount: (input.signals ?? bh.signals).length,
  };
}

export function mapToMissionControl(card: ExecutiveDecisionCard) {
  return {
    plantCard: {
      boilerName: card.boilerName,
      equipmentId: card.equipmentId,
      overallStatus: card.overallStatus,
      healthScore: card.overallHealth,
      confidence: card.overallConfidence,
      headline: card.headline,
    },
    boilerCard: {
      topPriority: card.topPriority,
      topOpportunity: card.topOpportunity,
      topRisk: card.topRisk,
      recommendedAction: card.recommendedTodayAction,
      owner: card.recommendedOwner,
      actionWindow: card.actionWindow,
      operationalReadiness: card.operationalReadiness.readyForOperation,
    },
    fleetRankingCard: {
      equipmentId: card.equipmentId,
      boilerName: card.boilerName,
      overallStatus: card.overallStatus,
      healthScore: card.overallHealth,
      confidence: card.overallConfidence,
      requiresAttention: card.operationalReadiness.requiresAttention,
      rankScore: card.overallHealth,
    },
    executiveCard: {
      headline: card.headline,
      summary: card.executiveSummary,
      status: card.overallStatus,
      topPriority: card.topPriority,
      topOpportunity: card.topOpportunity,
      topRisk: card.topRisk,
      topRootCause: card.topRootCause,
      businessImpact: card.businessImpact.summary,
      owner: card.recommendedOwner,
      actionWindow: card.actionWindow,
      confidence: card.overallConfidence,
      highlights: card.highlights,
    },
  };
}

export function mapToBoilerWorkspace(card: ExecutiveDecisionCard) {
  return {
    executiveOverview: {
      status: card.overallStatus,
      headline: card.headline,
      healthScore: card.overallHealth,
      trend: card.overallTrend,
      forecast: card.overallForecast,
      confidence: card.overallConfidence,
    },
    summaryCard: {
      narrative: card.executiveSummary,
      topPriority: card.topPriority,
      topOpportunity: card.topOpportunity,
      topRisk: card.topRisk,
      topRootCause: card.topRootCause,
      businessImpact: card.topBusinessImpact,
    },
    todaysFocus: {
      action: card.recommendedTodayAction,
      owner: card.recommendedOwner,
      window: card.actionWindow,
      keySignals: card.keySignals,
      topRecommendations: card.topRecommendations,
      topOpportunities: card.topOpportunities,
    },
  };
}

export function mapToFleetRanking(cards: ExecutiveDecisionCard[]) {
  return [...cards]
    .sort((a, b) => {
      const statusOrder: Record<string, number> = {
        CRITICAL: 0,
        "HIGH RISK": 1,
        WARNING: 2,
        ATTENTION: 3,
        NORMAL: 4,
        GOOD: 5,
      };
      const statusDiff =
        (statusOrder[a.overallStatus] ?? 4) - (statusOrder[b.overallStatus] ?? 4);
      if (statusDiff !== 0) return statusDiff;
      return a.overallHealth - b.overallHealth;
    })
    .map((card, index) => ({
      rank: index + 1,
      equipmentId: card.equipmentId,
      boilerName: card.boilerName,
      overallStatus: card.overallStatus,
      healthScore: card.overallHealth,
      headline: card.headline,
      requiresAttention: card.operationalReadiness.requiresAttention,
    }));
}
