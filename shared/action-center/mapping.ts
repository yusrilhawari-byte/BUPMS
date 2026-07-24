/**
 * Input normalization and downstream consumer mapping.
 */

import type {
  ActionCenterInput,
  ActionCenterItem,
  ActionCenterResult,
  NormalizedActionContext,
} from "./types";

export function normalizeActionInput(
  input: ActionCenterInput
): NormalizedActionContext {
  const card = input.executiveDecisionCard;
  const timeline = input.timeline;
  const forecast = input.forecast ?? timeline?.forecast;

  return {
    equipmentId: card.equipmentId,
    boilerName: card.boilerName,
    timestamp: card.generatedAt,
    executiveStatus: card.overallStatus,
    operationalStatus: input.operationalPriority.overallOperationalStatus,
    situation: input.situationAwareness.overallSituation,
    riskLevel: input.riskRadar.riskLevel,
    executiveHeadline: card.headline,
    executiveSummary: card.executiveSummary,
    trendLabel: card.overallTrend,
    forecastInterpretation:
      forecast?.interpretation ?? card.overallForecast,
    confidence: card.overallConfidence,
  };
}

export function mapToMissionControl(result: ActionCenterResult) {
  return {
    topActions: result.topActions.map((a) => ({
      id: a.id,
      title: a.title,
      owner: a.owner,
      window: a.executionWindow,
      type: a.actionType,
      score: a.rankScore,
    })),
    todayActions: result.todayActions.map((a) => ({
      id: a.id,
      title: a.title,
      action: a.recommendedAction,
      owner: a.owner,
    })),
    ownerQueue: groupByOwner(result.actionQueue),
    executionQueue: result.executionWindows,
    monitoringQueue: result.monitoringActions.map((a) => ({
      id: a.id,
      title: a.title,
      action: a.recommendedAction,
    })),
    overallStatus: result.overallStatus,
  };
}

export function mapToBoilerWorkspace(result: ActionCenterResult) {
  return {
    operatorChecklist: result.todayActions
      .concat(result.nextShiftActions.slice(0, 3))
      .map((a) => ({
        id: a.id,
        check: a.recommendedAction,
        title: a.title,
        owner: a.owner,
        window: a.executionWindow,
      })),
    maintenanceQueue: result.scheduledActions
      .filter(
        (a) =>
          a.actionType === "Maintenance" ||
          a.actionType === "Shutdown Preparation"
      )
      .map((a) => ({
        id: a.id,
        title: a.title,
        action: a.recommendedAction,
        owner: a.owner,
        window: a.executionWindow,
      })),
    optimizationQueue: result.optimizationActions.map((a) => ({
      id: a.id,
      title: a.title,
      action: a.recommendedAction,
      owner: a.owner,
      score: a.rankScore,
    })),
    engineeringQueue: result.actionQueue
      .filter((a) => a.source === "priority" || a.source === "risk-radar")
      .slice(0, 10)
      .map((a) => ({
        id: a.id,
        title: a.title,
        type: a.actionType,
        owner: a.owner,
        score: a.rankScore,
      })),
  };
}

export function mapToCmms(result: ActionCenterResult) {
  return result.actionQueue
    .filter(
      (a) =>
        a.actionType === "Maintenance" ||
        a.actionType === "Inspection" ||
        a.actionType === "Shutdown Preparation"
    )
    .map((a) => ({
      workOrderTitle: a.title,
      description: a.recommendedAction,
      assignedTo: a.owner,
      priority: a.priority,
      scheduledWindow: a.executionWindow,
      estimatedDuration: a.estimatedDuration,
      discipline: a.discipline,
      evidence: a.relatedEvidence,
    }));
}

export function mapToFleetActionOverview(results: ActionCenterResult[]) {
  return results.map((r) => ({
    equipmentId: r.equipmentId,
    boilerName: r.boilerName,
    status: r.overallStatus,
    queueSize: r.actionQueue.length,
    todayCount: r.todayActions.length,
    topAction: r.topActions[0]?.title ?? null,
    owner: r.topActions[0]?.owner ?? null,
  }));
}

function groupByOwner(
  items: ActionCenterItem[]
): Record<string, { title: string; window: string; score: number }[]> {
  const groups: Record<string, { title: string; window: string; score: number }[]> = {};
  for (const item of items.slice(0, 30)) {
    const existing = groups[item.owner] ?? [];
    existing.push({
      title: item.title,
      window: item.executionWindow,
      score: item.rankScore,
    });
    groups[item.owner] = existing;
  }
  return groups;
}
