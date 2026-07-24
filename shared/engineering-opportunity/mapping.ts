/**
 * Normalize inputs and downstream consumer mapping.
 */

import type { EngineeringOpportunityInput, NormalizedOpportunityContext } from "./types";

export function normalizeOpportunityInput(
  input: EngineeringOpportunityInput
): NormalizedOpportunityContext {
  const bh = input.boilerHealth;
  const timeline = input.timeline;
  const forecast = input.forecast ?? timeline?.forecast;

  const stableDisciplines = bh.disciplineScores.filter(
    (d) => d.score >= 75 && (d.status === "healthy" || d.status === "excellent")
  ).length;

  return {
    equipmentId: bh.equipmentId,
    boilerName: bh.boilerName,
    timestamp: bh.timestamp,
    healthScore: bh.overallHealthScore,
    healthStatus: bh.healthStatus,
    healthConfidence: bh.confidenceScore,
    trendDirection: timeline?.trend.direction ?? "stable",
    forecastStatus: forecast?.forecastStatus ?? "stable",
    operationalStatus:
      input.operationalPriority?.overallOperationalStatus ?? "NORMAL",
    stableDisciplineCount: stableDisciplines,
    healthyCapabilityCount: 0,
    maxOpportunityFromPriority:
      input.operationalPriority?.topOpportunity?.title ?? null,
  };
}

export function mapToMissionControl(
  result: import("./types").EngineeringOpportunityResult
) {
  const top = result.topOpportunity;
  return {
    topOpportunity: top?.title ?? null,
    estimatedSaving: top?.potentialSaving ?? null,
    roi: top?.estimatedROI ?? null,
    businessValue: result.estimatedBusinessValue.summary,
    owner: top?.owner ?? null,
    executionWindow: top?.executionWindow ?? null,
    confidence: result.confidence,
    opportunityStatus: result.overallOpportunityStatus,
    queueSize: result.opportunityQueue.length,
  };
}

export function mapToBoilerWorkspace(
  result: import("./types").EngineeringOpportunityResult
) {
  return {
    opportunityCards: result.opportunityQueue.slice(0, 8).map((i) => ({
      id: i.id,
      title: i.title,
      category: i.category,
      saving: i.potentialSaving,
      roi: i.estimatedROI,
      owner: i.owner,
      window: i.executionWindow,
      action: i.recommendedAction,
      confidence: i.confidence,
    })),
    optimizationQueue: result.opportunityQueue.map((i) => ({
      id: i.id,
      title: i.title,
      score: i.opportunityScore,
      category: i.category,
    })),
    opportunityTimeline: result.opportunityQueue.slice(0, 6).map((i) => ({
      window: i.executionWindow,
      item: i.title,
      owner: i.owner,
    })),
    evidenceLink: result.topOpportunity?.relatedEvidence[0] ?? null,
    executiveSummary: result.executiveSummary.narrative,
  };
}

export function countHealthyCapabilities(
  input: EngineeringOpportunityInput
): number {
  let count = 0;
  const rcr = input.rootCauseReasoning?.context;
  if (rcr) {
    count += rcr.healthyCapabilities.length;
  }
  return count;
}
