/**
 * Fleet boiler ranking — registry-driven composite scores.
 */

import {
  BUSINESS_SEVERITY_SCORES,
  getRankingWeights,
  OPPORTUNITY_STATUS_SCORES,
  PRIORITY_LEVEL_SCORES,
  RISK_LEVEL_SCORES,
  SITUATION_AVAILABILITY_SCORES,
} from "./registry";
import type { FleetRankingEntry, FleetStatus } from "./types";
import type { NormalizedBoilerSnapshot } from "./collector";

export function calculateCompositeScore(
  boiler: NormalizedBoilerSnapshot
): {
  compositeScore: number;
  healthScore: number;
  efficiencyScore: number;
  riskScore: number;
  availabilityScore: number;
  opportunityScore: number;
  productionScore: number;
  businessScore: number;
  priorityScore: number;
} {
  const weights = getRankingWeights();
  const entry = boiler.entry;

  const healthScore = boiler.healthScore;
  const efficiencyScore = boiler.efficiencyScore;
  const riskScore =
    RISK_LEVEL_SCORES[entry.riskRadar.riskLevel] ?? 50;
  const availabilityScore =
    SITUATION_AVAILABILITY_SCORES[entry.situationAwareness.overallSituation] ??
    70;
  const opportunityScore =
    OPPORTUNITY_STATUS_SCORES[
      entry.engineeringOpportunity.overallOpportunityStatus
    ] ?? 40;

  const cap = boiler.production.productionCapacity ?? 0;
  const prod = boiler.production.currentSteamProduction ?? 0;
  const productionScore =
    cap > 0 ? Math.round((prod / cap) * 100) : healthScore;

  const businessLabel =
    entry.boilerHealth.businessImpactSummary.severityLabel ?? "Moderate";
  const businessScore = BUSINESS_SEVERITY_SCORES[businessLabel] ?? 60;

  const topPriority = entry.operationalPriority.topPriority?.priority ?? "P5";
  const priorityScore = PRIORITY_LEVEL_SCORES[topPriority] ?? 50;

  const compositeScore = Math.round(
    healthScore * weights.health +
      efficiencyScore * weights.efficiency +
      riskScore * weights.risk +
      availabilityScore * weights.availability +
      opportunityScore * weights.opportunity +
      productionScore * weights.production +
      businessScore * weights.businessImpact +
      priorityScore * weights.priority
  );

  return {
    compositeScore,
    healthScore,
    efficiencyScore,
    riskScore,
    availabilityScore,
    opportunityScore,
    productionScore,
    businessScore,
    priorityScore,
  };
}

export function generateFleetRanking(
  boilers: NormalizedBoilerSnapshot[],
  fleetStatus: FleetStatus
): FleetRankingEntry[] {
  const ranked = boilers
    .map((boiler) => {
      const scores = calculateCompositeScore(boiler);
      return {
        rank: 0,
        equipmentId: boiler.entry.equipmentId,
        boilerName: boiler.entry.boilerName,
        ...scores,
        fleetStatus,
        headline: boiler.entry.executiveDecisionCard.headline,
      };
    })
    .sort((a, b) => b.compositeScore - a.compositeScore);

  return ranked.map((entry, index) => ({
    ...entry,
    rank: index + 1,
  }));
}

export function findBestPerformingBoiler(
  ranking: FleetRankingEntry[]
): FleetRankingEntry | null {
  return ranking[0] ?? null;
}
