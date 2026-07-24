/**
 * Action Center Engine orchestrator.
 * Unified execution queue — consumes deterministic outputs only.
 */

import { collectAllActions, resetActionCounter } from "./collector";
import { deduplicateActions } from "./deduplicator";
import { ACTION_CENTER_MODULE_METADATA } from "./metadata";
import { normalizeActionInput } from "./mapping";
import { applyOwners, buildOwnerAssignments } from "./owner";
import {
  QUEUE_LIMIT,
  resolveOverallStatus,
  TOP_ACTION_LIMIT,
} from "./registry";
import { rankActions, splitActionQueues } from "./ranking";
import { applyScheduleNotes } from "./schedule";
import {
  applyExecutionWindows,
  buildActionTimeline,
  buildExecutionWindows,
} from "./window";
import type {
  ActionAiMetadata,
  ActionBusinessSummary,
  ActionCenterInput,
  ActionCenterResult,
  ActionDigitalTwinMetadata,
  ActionHistorianMetadata,
  ActionPlannerMetadata,
} from "./types";

function buildExecutiveSummary(
  context: ReturnType<typeof normalizeActionInput>,
  queueSize: number,
  todayCount: number,
  topTitle: string | null
): string {
  const focus = topTitle ?? "routine monitoring";
  return (
    `${context.boilerName} Action Center: ${queueSize} actions in queue, ` +
    `${todayCount} for today. Situation: ${context.situation}. ` +
    `Risk level: ${context.riskLevel}. Top focus: ${focus}. ` +
    `${context.executiveSummary.slice(0, 120)}`
  ).slice(0, 500);
}

function buildBusinessSummary(
  input: ActionCenterInput
): ActionBusinessSummary {
  const impacts = input.operationalPriority.priorityQueue
    .map((i) => i.businessImpact)
    .filter((i): i is NonNullable<typeof i> => i !== null);

  const oppAnnual =
    input.engineeringOpportunity.estimatedBusinessValue.totalAnnualProjection;
  const total = impacts.reduce((s, i) => s + (i.annualProjection ?? 0), 0);
  const currency =
    impacts[0]?.currency ??
    input.engineeringOpportunity.estimatedBusinessValue.currency ??
    "USD";

  return {
    summary:
      total > 0 || oppAnnual
        ? `Combined action business exposure: ${currency} ${(total + (oppAnnual ?? 0)).toLocaleString()}/yr (from existing estimates).`
        : input.operationalPriority.businessPriority.summary,
    currency,
    totalProjection: total > 0 ? total : oppAnnual,
  };
}

export function runActionCenter(
  input: ActionCenterInput
): ActionCenterResult {
  resetActionCounter();
  const generatedAt =
    input.executiveDecisionCard.generatedAt ?? new Date().toISOString();
  const context = normalizeActionInput(input);

  const rawActions = collectAllActions(input);
  const { merged, mergeTrace } = deduplicateActions(rawActions);

  let queue = rankActions(merged);
  queue = applyExecutionWindows(queue);
  queue = applyOwners(queue);
  queue = applyScheduleNotes(queue);
  queue = queue.slice(0, QUEUE_LIMIT);

  const split = splitActionQueues(queue);
  const topActions = queue.slice(0, TOP_ACTION_LIMIT);

  const overallStatus = resolveOverallStatus(
    context.operationalStatus,
    context.riskLevel
  );

  const estimatedBusinessImpact = buildBusinessSummary(input);
  const estimatedRiskReduction =
    input.riskRadar.highestRisk
      ? `Addressing "${input.riskRadar.highestRisk.title}" reduces ${input.riskRadar.riskLevel} operational risk.`
      : null;
  const estimatedOpportunityGain =
    input.engineeringOpportunity.estimatedBusinessValue.summary;

  const supportingEvidence = [
    ...new Set(queue.flatMap((a) => a.relatedEvidence)),
  ].slice(0, 12);

  const supportingSignals = [
    ...new Set(queue.flatMap((a) => a.relatedSignals)),
    ...(input.signals?.slice(0, 6).map((s) => s.signalCode) ?? []),
  ].slice(0, 12);

  const executiveSummary = buildExecutiveSummary(
    context,
    queue.length,
    split.today.length,
    topActions[0]?.title ?? null
  );

  const ownerAssignments = buildOwnerAssignments(queue);
  const executionWindows = buildExecutionWindows(queue);
  const actionTimeline = buildActionTimeline(queue);

  const cmmsCandidates = queue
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

  const aiMetadata: ActionAiMetadata = {
    assumptions: [
      "Action Center aggregates deterministic outputs into unified execution queue.",
      "No engineering calculations, health scoring, or business recalculation.",
      "Ranking, merge, owner, and window rules defined exclusively in registry.ts.",
      "CMMS/ERP mappings consume action queue contract directly.",
    ],
    collectionTrace: [
      `Raw actions collected: ${rawActions.length}`,
      `After deduplication: ${merged.length}`,
      `Final queue: ${queue.length}`,
      `Today: ${split.today.length} | Next Shift: ${split.nextShift.length}`,
      `Monitoring: ${split.monitoring.length} | Optimization: ${split.optimization.length}`,
    ],
    mergeTrace,
    rankingTrace: topActions
      .slice(0, 5)
      .map((a) => `${a.title}: score=${a.rankScore} type=${a.actionType}`),
    sourceModules: [
      "operational-priority",
      "engineering-opportunity",
      "risk-radar",
      "situation-awareness",
      "executive-decision-card",
      input.recommendationBundle ? "recommendations" : null,
      input.timeline ? "timeline" : null,
    ].filter((m): m is string => m !== null),
  };

  const historianMetadata: ActionHistorianMetadata = {
    timestamp: generatedAt,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    overallStatus,
    queueSize: queue.length,
  };

  const plannerMetadata: ActionPlannerMetadata = {
    plannerReady: input.operationalPriority.plannerMetadata.plannerReady,
    cmmsReady: cmmsCandidates.length > 0,
    immediateCount: split.today.filter(
      (a) => a.actionType === "Immediate"
    ).length,
    todayCount: split.today.length,
    maintenanceCount: split.scheduled.filter(
      (a) => a.actionType === "Maintenance"
    ).length,
    workOrderCandidates: cmmsCandidates.map((c) => c.workOrderTitle),
  };

  const digitalTwinMetadata: ActionDigitalTwinMetadata = {
    assetContext: context.boilerName,
    actionDisciplines: [...new Set(queue.map((a) => a.discipline))],
    signalCount: input.signals?.length ?? 0,
  };

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    overallStatus,
    actionQueue: queue,
    topActions,
    todayActions: split.today,
    nextShiftActions: split.nextShift,
    scheduledActions: split.scheduled,
    monitoringActions: split.monitoring,
    optimizationActions: split.optimization,
    ownerAssignments,
    executionWindows,
    estimatedBusinessImpact,
    estimatedRiskReduction,
    estimatedOpportunityGain,
    supportingEvidence,
    supportingSignals,
    supportingTimeline: context.trendLabel,
    supportingForecast: context.forecastInterpretation,
    executiveHeadline: context.executiveHeadline,
    executiveSummary,
    confidence: context.confidence,
    actionTimeline,
    generatedAt,
    historianMetadata,
    plannerMetadata,
    digitalTwinMetadata,
    aiMetadata,
  };
}

export { ACTION_CENTER_MODULE_METADATA };
