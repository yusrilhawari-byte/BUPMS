/**
 * Action collection from all decision layers.
 */

import {
  assignActionOwner,
  getMergeGroupByKeyword,
  mapActionType,
  resolveExecutionWindow,
} from "./registry";
import type { ExecutiveDecisionCard } from "../executive-decision-card";
import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";
import type { RiskRadarResult } from "../risk-radar";
import type { SituationAwarenessResult } from "../situation-awareness";
import type { EngineeringSignal } from "@/shared/signals";
import type {
  ActionCenterInput,
  ActionCenterItem,
  ActionSource,
  ActionType,
  NormalizedActionContext,
  RecommendationBundle,
} from "./types";

let actionCounter = 0;

function nextId(): string {
  actionCounter += 1;
  return `action-center-${actionCounter}`;
}

function buildItem(
  partial: Omit<ActionCenterItem, "id" | "rankScore" | "owner" | "executionWindow"> & {
    owner?: string;
    executionWindow?: import("./types").ExecutionWindow;
  }
): ActionCenterItem {
  const text = `${partial.title} ${partial.description} ${partial.recommendedAction}`;
  const mergeGroup = getMergeGroupByKeyword(text);
  const title = mergeGroup?.mergedTitle ?? partial.title;
  const description = mergeGroup?.mergedDescription ?? partial.description;
  const recommendedAction = mergeGroup?.mergedAction ?? partial.recommendedAction;
  const actionType = mergeGroup?.actionType ?? partial.actionType;
  const discipline = mergeGroup?.primaryDiscipline ?? partial.discipline;

  const owner = assignActionOwner(
    actionType,
    discipline,
    text,
    partial.owner
  );
  const executionWindow =
    partial.executionWindow ??
    resolveExecutionWindow(actionType, partial.priority);

  return {
    ...partial,
    id: nextId(),
    title,
    description,
    recommendedAction,
    actionType,
    discipline,
    owner,
    executionWindow,
    rankScore: 0,
  };
}

export function collectFromPriority(
  priority: OperationalPriorityResult
): ActionCenterItem[] {
  const items: ActionCenterItem[] = [];

  for (const item of priority.priorityQueue) {
    items.push(
      buildItem({
        title: item.title,
        description: item.description,
        actionType: mapActionType(item.category, `${item.title} ${item.category}`),
        source: "priority",
        discipline: item.discipline,
        recommendedAction: item.recommendedAction,
        owner: item.owner,
        executionWindow: mapTargetWindow(item.targetWindow),
        priority: item.priority,
        businessImpact: item.businessImpact,
        relatedEvidence: item.relatedEvidence,
        relatedSignals: item.relatedSignals,
        confidence: item.confidence,
        estimatedDuration: item.estimatedDuration,
      })
    );
  }

  return items;
}

function mapTargetWindow(
  window: string
): import("./types").ExecutionWindow {
  const map: Record<string, import("./types").ExecutionWindow> = {
    Immediate: "Immediate",
    "Within 2 Hours": "Immediate",
    Today: "Today",
    "Next Shift": "Next Shift",
    "This Week": "This Week",
    Shutdown: "Shutdown",
    "Long Term": "Long Term",
  };
  return map[window] ?? "This Week";
}

export function collectFromOpportunity(
  opportunity: EngineeringOpportunityResult
): ActionCenterItem[] {
  return opportunity.opportunityQueue.slice(0, 12).map((opp) =>
    buildItem({
      title: opp.title,
      description: opp.description,
      actionType: "Optimization",
      source: "opportunity",
      discipline: opp.discipline,
      recommendedAction: opp.recommendedAction,
      owner: opp.owner,
      executionWindow: mapOpportunityWindow(opp.executionWindow),
      priority: "P5",
      businessImpact: opp.businessValue,
      relatedEvidence: opp.relatedEvidence,
      relatedSignals: opp.relatedSignals,
      confidence: opp.confidence,
      estimatedDuration: null,
    })
  );
}

function mapOpportunityWindow(
  window: string
): import("./types").ExecutionWindow {
  const map: Record<string, import("./types").ExecutionWindow> = {
    Today: "Today",
    "Next Shift": "Next Shift",
    "This Week": "This Week",
    Shutdown: "Shutdown",
    "Long Term": "Long Term",
  };
  return map[window] ?? "This Week";
}

export function collectFromRiskRadar(radar: RiskRadarResult): ActionCenterItem[] {
  const items: ActionCenterItem[] = [];

  for (const risk of radar.emergingRisks.slice(0, 10)) {
    items.push(
      buildItem({
        title: risk.title,
        description: risk.description,
        actionType: mapRiskWindowToType(risk.estimatedWindow),
        source: "risk-radar",
        discipline: risk.discipline,
        recommendedAction: risk.recommendedAction,
        owner: risk.recommendedOwner,
        priority: risk.severity === "critical" ? "P1" : risk.severity === "high" ? "P2" : "P3",
        businessImpact: risk.businessImpact,
        relatedEvidence: [],
        relatedSignals: risk.supportingSignals,
        confidence: risk.confidence,
        estimatedDuration: null,
      })
    );
  }

  for (const monitor of radar.monitoringItems.slice(0, 6)) {
    items.push(
      buildItem({
        title: monitor.slice(0, 60),
        description: monitor,
        actionType: "Monitoring",
        source: "monitoring",
        discipline: "plant",
        recommendedAction: monitor,
        priority: "P5",
        businessImpact: null,
        relatedEvidence: [],
        relatedSignals: [],
        confidence: radar.confidence,
        estimatedDuration: null,
      })
    );
  }

  return items;
}

function mapRiskWindowToType(window: string): ActionType {
  if (window === "Immediate") return "Immediate";
  if (window === "Today") return "Today";
  if (window === "Next Shift") return "Next Shift";
  if (window === "24 Hours") return "Today";
  if (window === "3 Days" || window === "7 Days") return "Planned";
  return "Monitoring";
}

export function collectFromSituation(
  situation: SituationAwarenessResult
): ActionCenterItem[] {
  const items: ActionCenterItem[] = [];

  if (situation.todayFocus) {
    items.push(
      buildItem({
        title: "Today's Focus",
        description: situation.todayFocus,
        actionType: "Today",
        source: "situation",
        discipline: "plant",
        recommendedAction: situation.todayFocus,
        priority: "P2",
        businessImpact: null,
        relatedEvidence: [],
        relatedSignals: situation.keySignals.slice(0, 4),
        confidence: situation.confidence,
        estimatedDuration: null,
      })
    );
  }

  if (situation.shiftFocus && situation.shiftFocus !== situation.todayFocus) {
    items.push(
      buildItem({
        title: "Shift Focus",
        description: situation.shiftFocus,
        actionType: "Next Shift",
        source: "situation",
        discipline: "plant",
        recommendedAction: situation.shiftFocus,
        priority: "P3",
        businessImpact: null,
        relatedEvidence: [],
        relatedSignals: [],
        confidence: situation.confidence,
        estimatedDuration: null,
      })
    );
  }

  for (const attention of situation.recommendedAttention.slice(0, 4)) {
    items.push(
      buildItem({
        title: attention.slice(0, 50),
        description: attention,
        actionType: "Inspection",
        source: "situation",
        discipline: "plant",
        recommendedAction: attention,
        priority: "P3",
        businessImpact: null,
        relatedEvidence: [],
        relatedSignals: [],
        confidence: situation.confidence,
        estimatedDuration: null,
      })
    );
  }

  for (const monitor of situation.recommendedMonitoring.slice(0, 4)) {
    items.push(
      buildItem({
        title: monitor.slice(0, 50),
        description: monitor,
        actionType: "Monitoring",
        source: "monitoring",
        discipline: "plant",
        recommendedAction: monitor,
        priority: "P5",
        businessImpact: null,
        relatedEvidence: [],
        relatedSignals: situation.keySignals.slice(0, 2),
        confidence: situation.confidence,
        estimatedDuration: null,
      })
    );
  }

  return items;
}

export function collectFromExecutive(
  card: ExecutiveDecisionCard
): ActionCenterItem[] {
  if (!card.recommendedTodayAction) return [];

  return [
    buildItem({
      title: card.topPriority ?? "Executive Priority Action",
      description: card.executiveSummary.slice(0, 120),
      actionType: "Today",
      source: "executive",
      discipline: "plant",
      recommendedAction: card.recommendedTodayAction,
      owner: card.recommendedOwner ?? undefined,
      priority: "P2",
      businessImpact: null,
      relatedEvidence: card.topEvidence.slice(0, 4),
      relatedSignals: card.keySignals.slice(0, 4),
      confidence: card.overallConfidence,
      estimatedDuration: null,
    }),
  ];
}

export function collectFromRecommendations(
  bundle?: RecommendationBundle
): ActionCenterItem[] {
  if (!bundle) return [];

  return bundle.recommendations.slice(0, 10).map((rec) =>
    buildItem({
      title: rec.title,
      description: rec.description,
      actionType: mapActionType(rec.executionCategory, rec.title),
      source: "recommendation",
      discipline: rec.discipline,
      recommendedAction: rec.description,
      priority: rec.priority,
      businessImpact: rec.estimatedBusinessImpact,
      relatedEvidence: rec.relatedEvidence,
      relatedSignals: rec.relatedSignals,
      confidence: rec.confidence,
      estimatedDuration: rec.estimatedDuration,
    })
  );
}

export function collectFromSignals(
  signals: EngineeringSignal[]
): ActionCenterItem[] {
  return signals
    .filter((s) => s.severity === "critical" || s.severity === "high")
    .slice(0, 6)
    .map((signal) =>
      buildItem({
        title: signal.title,
        description: signal.description,
        actionType: signal.severity === "critical" ? "Immediate" : "Today",
        source: "signal",
        discipline: signal.capabilityId.split("-")[0] ?? "plant",
        recommendedAction: signal.recommendedAction,
        priority: signal.severity === "critical" ? "P1" : "P2",
        businessImpact: null,
        relatedEvidence: [],
        relatedSignals: [signal.signalCode],
        confidence: signal.confidence,
        estimatedDuration: null,
      })
    );
}

export function collectAllActions(input: ActionCenterInput): ActionCenterItem[] {
  const signals = input.signals ?? [];

  return [
    ...collectFromExecutive(input.executiveDecisionCard),
    ...collectFromPriority(input.operationalPriority),
    ...collectFromRiskRadar(input.riskRadar),
    ...collectFromSituation(input.situationAwareness),
    ...collectFromOpportunity(input.engineeringOpportunity),
    ...collectFromRecommendations(input.recommendationBundle),
    ...collectFromSignals(signals),
  ];
}

export function resetActionCounter(): void {
  actionCounter = 0;
}
