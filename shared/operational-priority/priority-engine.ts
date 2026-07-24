/**
 * Operational Priority Engine orchestrator.
 */

import { applyActionWindows } from "./action-window";
import { buildBusinessPrioritySummary } from "./business-priority";
import {
  collectAllBusinessImpacts,
  normalizeOperationalInput,
} from "./mapping";
import { OPERATIONAL_PRIORITY_MODULE_METADATA } from "./metadata";
import { buildOwnerAssignments } from "./owner";
import { deriveOperationalConfidence } from "./priority-score";
import {
  buildPriorityQueue,
  collectFromCorrelation,
  collectFromRecommendations,
  collectFromRootCause,
  findTopOpportunity,
  findTopRisk,
  mergeQueueItems,
  splitQueueByCategory,
} from "./queue";
import {
  collectRisks,
  deriveOperationalStatus,
} from "./risk-priority";
import { getRankingWeights } from "./registry";
import type {
  OperationalAiMetadata,
  OperationalDigitalTwinMetadata,
  OperationalExecutiveSummary,
  OperationalHistorianMetadata,
  OperationalPlannerMetadata,
  OperationalPriorityInput,
  OperationalPriorityResult,
} from "./types";

function buildExecutiveSummary(
  context: ReturnType<typeof normalizeOperationalInput>,
  topItem: import("./types").OperationalQueueItem | null,
  status: import("./types").OperationalStatus
): OperationalExecutiveSummary {
  const primaryIssue = topItem?.title
    ? topItem.title
    : context.rootCause !== "none"
      ? context.rootCause
      : "Routine operations";

  const inspectionTarget = topItem?.recommendedAction ?? "Continue monitoring";

  const narrative = topItem
    ? `Current operational priority is ${primaryIssue}. ${topItem.targetWindow === "Immediate" ? "Immediate" : "Scheduled"} action is recommended: ${inspectionTarget}. This was prioritized because ${context.trendDirection !== "stable" ? `declining trend (${context.trendDeltaPercent}%), ` : ""}${topItem.businessImpact?.severityLabel ? `${topItem.businessImpact.severityLabel.toLowerCase()} business impact, ` : ""}and ${topItem.confidence}% confidence were detected.`
    : `Boiler health is ${context.healthStatus} with score ${context.healthScore}. Continue routine operational monitoring.`;

  return {
    headline: `Operational Status: ${status} — ${primaryIssue}`,
    narrative,
    primaryIssue,
    recommendedFocus: topItem?.recommendedAction ?? "Routine monitoring",
    operationalStatus: status,
  };
}

export function runOperationalPriority(
  input: OperationalPriorityInput
): OperationalPriorityResult {
  const generatedAt = input.boilerHealth.timestamp ?? new Date().toISOString();
  const context = normalizeOperationalInput(input);
  const defaultRisk = collectRisks(
    input.boilerHealth,
    input.rootCauseReasoning,
    input.signals ?? input.boilerHealth.signals
  );

  const rawItems = [
    ...collectFromRecommendations(
      input.recommendations,
      context,
      defaultRisk
    ),
    ...(input.rootCauseReasoning
      ? collectFromRootCause(input.rootCauseReasoning, context, defaultRisk)
      : []),
    ...(input.crossDisciplineCorrelation
      ? collectFromCorrelation(
          input.crossDisciplineCorrelation,
          context,
          defaultRisk
        )
      : []),
  ];

  const { mergeTrace } = mergeQueueItems(rawItems);
  let queue = buildPriorityQueue(rawItems);
  queue = applyActionWindows(queue);

  const topPriority = queue[0] ?? null;
  const topOpportunity = findTopOpportunity(queue);
  const topRisk = findTopRisk(queue);
  const hasP1 = queue.some((i) => i.priority === "P1");

  const split = splitQueueByCategory(queue);

  const overallOperationalStatus = deriveOperationalStatus(
    input.boilerHealth,
    topRisk?.riskLevel ?? defaultRisk,
    hasP1
  );

  const businessImpacts = collectAllBusinessImpacts(input);
  const businessPriority = buildBusinessPrioritySummary(
    businessImpacts,
    topPriority?.title ?? context.businessImpactSummary
  );

  const confidence = topPriority
    ? deriveOperationalConfidence(context, topPriority.confidence)
    : context.healthConfidence;

  const executiveSummary = buildExecutiveSummary(
    context,
    topPriority,
    overallOperationalStatus
  );

  const ownerAssignments = buildOwnerAssignments(queue);

  const rankingTrace = queue.slice(0, 5).map(
    (i) => `${i.title}: score=${i.priorityScore} priority=${i.priority} owner=${i.owner}`
  );

  const weights = getRankingWeights();
  const aiMetadata: OperationalAiMetadata = {
    assumptions: [
      "Operational priority consumes engineering outputs only — no formula recalculation.",
      "Ranking weights defined exclusively in registry.ts.",
      "Duplicate recommendations merged per OPERATIONAL_MERGE_REGISTRY.",
      "This module is the single source of truth for operational prioritization.",
    ],
    formulaTrace: [
      "No formulas evaluated — priority score from weighted registry factors.",
    ],
    rankingTrace,
    mergeTrace,
    weightTrace: Object.entries(weights).map(([k, v]) => `${k}=${v}`),
  };

  const historianMetadata: OperationalHistorianMetadata = {
    timestamp: generatedAt,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    queueSize: queue.length,
    operationalStatus: overallOperationalStatus,
  };

  const digitalTwinMetadata: OperationalDigitalTwinMetadata = {
    assetContext: context.boilerName,
    affectedDisciplines: [
      ...new Set(queue.map((i) => i.discipline)),
    ],
    prioritySignalCount: context.signalCount,
  };

  const plannerMetadata: OperationalPlannerMetadata = {
    plannerReady: queue.length > 0,
    immediateCount: split.immediate.length,
    todayCount: split.today.length,
    maintenanceCount: split.maintenance.length,
    estimatedTotalDuration: `${queue.length * 45} minutes (estimated)`,
  };

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    overallOperationalStatus,
    priorityQueue: queue,
    topPriority,
    topOpportunity,
    topRisk,
    todayActions: split.today,
    nextShiftActions: split.nextShift,
    maintenanceActions: split.maintenance,
    observeItems: split.observe,
    futureImprovement: split.future,
    executiveSummary,
    confidence,
    ownerAssignments,
    businessPriority,
    generatedAt,
    historianMetadata,
    digitalTwinMetadata,
    plannerMetadata,
    aiMetadata,
  };
}

export { OPERATIONAL_PRIORITY_MODULE_METADATA };
