/**
 * Normalize operational priority inputs.
 */

import type { OperationalPriorityInput, NormalizedOperationalContext } from "./types";

export function normalizeOperationalInput(
  input: OperationalPriorityInput
): NormalizedOperationalContext {
  const bh = input.boilerHealth;
  const timeline = input.timeline;
  const forecast = input.forecast ?? timeline?.forecast;
  const signals = input.signals ?? bh.signals;

  const severities = signals.map((s) => s.severity);
  const maxSignalSeverity = severities.includes("critical")
    ? "critical"
    : severities.includes("high")
      ? "high"
      : severities.includes("medium")
        ? "medium"
        : "normal";

  return {
    equipmentId: bh.equipmentId,
    boilerName: bh.boilerName,
    timestamp: bh.timestamp,
    healthScore: bh.overallHealthScore,
    healthStatus: bh.healthStatus,
    healthConfidence: bh.confidenceScore,
    trendDirection: timeline?.trend.direction ?? "unknown",
    trendDeltaPercent: timeline?.trend.deltaPercent ?? 0,
    forecastStatus: forecast?.forecastStatus ?? "stable",
    forecastConfidence: forecast?.confidence ?? bh.confidenceScore,
    highestRiskCategory: bh.highestRisk.category,
    highestRiskLevel: bh.highestRisk.level,
    rootCause:
      input.rootCauseReasoning?.overallRootCause ?? "none",
    correlationFindingCount:
      input.crossDisciplineCorrelation?.findings.length ?? 0,
    signalCount: signals.length,
    maxSignalSeverity,
    businessImpactSummary: bh.businessImpactSummary.summary,
  };
}

export function mapToMissionControl(
  result: import("./types").OperationalPriorityResult
) {
  return {
    topPriority: result.topPriority
      ? {
          title: result.topPriority.title,
          priority: result.topPriority.priority,
          owner: result.topPriority.owner,
          confidence: result.topPriority.confidence,
          action: result.topPriority.recommendedAction,
        }
      : null,
    topOpportunity: result.topOpportunity?.title ?? null,
    topRisk: result.topRisk?.title ?? null,
    immediateAction: result.priorityQueue.find((i) => i.category === "immediate")
      ?.recommendedAction ?? null,
    priorityQueue: result.priorityQueue.slice(0, 10).map((i) => ({
      id: i.id,
      title: i.title,
      priority: i.priority,
      owner: i.owner,
    })),
    businessPriority: result.businessPriority.primaryCategory,
    owner: result.topPriority?.owner ?? "Utility Supervisor",
    confidence: result.confidence,
    operationalStatus: result.overallOperationalStatus,
  };
}

export function mapToBoilerWorkspace(
  result: import("./types").OperationalPriorityResult
) {
  return {
    operationalQueue: result.priorityQueue.map((i) => ({
      id: i.id,
      title: i.title,
      priority: i.priority,
      category: i.category,
      owner: i.owner,
      targetWindow: i.targetWindow,
      action: i.recommendedAction,
      confidence: i.confidence,
      evidence: i.relatedEvidence,
      signals: i.relatedSignals,
    })),
    actionCards: result.todayActions.concat(result.priorityQueue.filter((i) => i.category === "immediate")).map((i) => ({
      id: i.id,
      title: i.title,
      description: i.description,
      owner: i.owner,
      window: i.targetWindow,
      duration: i.estimatedDuration,
    })),
    priorityTimeline: [
      ...result.priorityQueue
        .filter((i) => i.category === "immediate")
        .map((i) => ({ window: "Immediate", item: i.title })),
      ...result.todayActions.map((i) => ({ window: "Today", item: i.title })),
      ...result.nextShiftActions.map((i) => ({ window: "Next Shift", item: i.title })),
      ...result.maintenanceActions.map((i) => ({ window: "Maintenance", item: i.title })),
    ],
    responsibleOwner: result.topPriority?.owner ?? "Utility Supervisor",
    evidenceLink: result.topPriority?.relatedEvidence[0] ?? null,
    executiveSummary: result.executiveSummary.narrative,
  };
}

export function collectAllBusinessImpacts(
  input: OperationalPriorityInput
): import("../business/impact-types").BusinessImpactEstimate[] {
  const impacts: import("../business/impact-types").BusinessImpactEstimate[] = [
    input.boilerHealth.businessImpactSummary,
  ];

  if (input.businessImpacts) impacts.push(...input.businessImpacts);
  if (input.rootCauseReasoning)
    impacts.push(input.rootCauseReasoning.businessImpact);
  if (input.crossDisciplineCorrelation)
    impacts.push(input.crossDisciplineCorrelation.aggregatedBusinessImpact);

  for (const rec of input.recommendations) {
    if (rec.estimatedBusinessImpact) impacts.push(rec.estimatedBusinessImpact);
  }

  return impacts;
}
