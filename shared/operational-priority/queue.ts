/**
 * Operational priority queue builder and merge logic.
 */

import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";
import { getMergeGroupByKeyword, OPERATIONAL_MERGE_REGISTRY } from "./registry";
import { assignOwner } from "./owner";
import {
  buildWeightTrace,
  calculatePriorityScore,
  deriveCategoryFromLevel,
  derivePriorityLevel,
  scoreBusinessImpact,
} from "./priority-score";
import { deriveRiskFromSeverity } from "./risk-priority";
import type {
  NormalizedOperationalContext,
  OperationalQueueItem,
  OperationalRiskLevel,
} from "./types";

let itemCounter = 0;

function nextItemId(): string {
  itemCounter += 1;
  return `op-priority-${itemCounter}`;
}

function recToQueueItem(
  rec: EngineeringRecommendation,
  context: NormalizedOperationalContext,
  defaultRisk: OperationalRiskLevel
): OperationalQueueItem {
  const text = `${rec.title} ${rec.description} ${rec.reason}`;
  const mergeGroup = getMergeGroupByKeyword(text);
  const businessScore = scoreBusinessImpact(
    rec.estimatedBusinessImpact?.severityLabel ?? "Moderate",
    rec.estimatedBusinessImpact?.dailyCostEstimate ?? null
  );

  const score = calculatePriorityScore({
    engineeringRisk: deriveRiskFromSeverity(rec.severity),
    businessImpactScore: businessScore,
    confidence: rec.confidence,
    trendDirection: context.trendDirection,
    forecastStatus: context.forecastStatus,
    healthScore: context.healthScore,
    signalSeverity: context.maxSignalSeverity,
    supportingDisciplineCount: 1,
  });

  const priority = derivePriorityLevel(score);
  const category = deriveCategoryFromLevel(priority);
  const riskLevel = deriveRiskFromSeverity(rec.severity) ?? defaultRisk;

  const title = mergeGroup?.mergedTitle ?? rec.title;
  const description = mergeGroup?.mergedDescription ?? rec.description;
  const action = mergeGroup?.mergedAction ?? rec.description;

  const partial: OperationalQueueItem = {
    id: nextItemId(),
    title,
    priority,
    discipline: rec.discipline,
    category,
    description,
    reason: rec.reason,
    businessImpact: rec.estimatedBusinessImpact,
    riskLevel,
    confidence: rec.confidence,
    recommendedAction: action,
    estimatedDuration: rec.estimatedDuration,
    requiredSkill: mergeGroup?.requiredSkill ?? "Utility Operations",
    owner: "Utility Supervisor",
    targetWindow: "Next Shift",
    relatedKPIs: [],
    relatedCapabilities: rec.relatedEvidence,
    relatedSignals: rec.relatedSignals,
    relatedEvidence: rec.relatedEvidence,
    priorityScore: score,
  };

  const { owner, requiredSkill } = assignOwner(partial);
  return { ...partial, owner, requiredSkill };
}

function mergeQueueItems(items: OperationalQueueItem[]): {
  merged: OperationalQueueItem[];
  mergeTrace: string[];
} {
  const mergeTrace: string[] = [];
  const groups = new Map<string, OperationalQueueItem[]>();

  for (const item of items) {
    const text = `${item.title} ${item.description} ${item.relatedSignals.join(" ")}`;
    const group = getMergeGroupByKeyword(text);
    const key = group?.id ?? item.id;
    const existing = groups.get(key) ?? [];
    existing.push(item);
    groups.set(key, existing);
  }

  const merged: OperationalQueueItem[] = [];

  for (const [key, groupItems] of groups) {
    if (groupItems.length === 1) {
      merged.push(groupItems[0]);
      continue;
    }

    const registryGroup = OPERATIONAL_MERGE_REGISTRY.find((g) => g.id === key);
    const sorted = [...groupItems].sort(
      (a, b) => b.priorityScore - a.priorityScore
    );
    const primary = sorted[0];
    const mergedIds = groupItems.map((i) => i.id);

    mergeTrace.push(
      `Merged ${groupItems.length} items into "${registryGroup?.mergedTitle ?? primary.title}" [${mergedIds.join(", ")}]`
    );

    const mergedItem: OperationalQueueItem = {
      ...primary,
      id: nextItemId(),
      title: registryGroup?.mergedTitle ?? primary.title,
      description: registryGroup?.mergedDescription ?? primary.description,
      recommendedAction: registryGroup?.mergedAction ?? primary.recommendedAction,
      discipline: registryGroup?.primaryDiscipline ?? primary.discipline,
      relatedSignals: [
        ...new Set(groupItems.flatMap((i) => i.relatedSignals)),
      ],
      relatedCapabilities: [
        ...new Set(groupItems.flatMap((i) => i.relatedCapabilities)),
      ],
      relatedEvidence: [
        ...new Set(groupItems.flatMap((i) => i.relatedEvidence)),
      ],
      priorityScore: Math.max(...groupItems.map((i) => i.priorityScore)),
      confidence: Math.round(
        groupItems.reduce((s, i) => s + i.confidence, 0) / groupItems.length
      ),
      mergedFrom: mergedIds,
      reason: groupItems.map((i) => i.reason).join(" "),
    };

    const { owner, requiredSkill } = assignOwner(mergedItem);
    merged.push({ ...mergedItem, owner, requiredSkill });
  }

  return { merged, mergeTrace };
}

export function collectFromRecommendations(
  recommendations: EngineeringRecommendation[],
  context: NormalizedOperationalContext,
  defaultRisk: OperationalRiskLevel
): OperationalQueueItem[] {
  return recommendations.map((rec) =>
    recToQueueItem(rec, context, defaultRisk)
  );
}

export function collectFromRootCause(
  rootCause: RootCauseReasoningResult,
  context: NormalizedOperationalContext,
  defaultRisk: OperationalRiskLevel
): OperationalQueueItem[] {
  const items: OperationalQueueItem[] = [];

  for (const action of rootCause.recommendedActions.slice(0, 5)) {
    items.push(
      recToQueueItem(
        {
          ...action,
          reason: `${rootCause.overallRootCause}. ${action.reason}`,
        },
        context,
        defaultRisk
      )
    );
  }

  return items;
}

export function collectFromCorrelation(
  correlation: CrossDisciplineCorrelationResult,
  context: NormalizedOperationalContext,
  defaultRisk: OperationalRiskLevel
): OperationalQueueItem[] {
  return correlation.findings.slice(0, 5).map((finding) => {
    const score = calculatePriorityScore({
      engineeringRisk: deriveRiskFromSeverity(
        finding.priority === "immediate" ? "critical" : finding.priority === "high" ? "high" : "medium"
      ),
      businessImpactScore: scoreBusinessImpact(
        finding.businessImpact.severityLabel,
        finding.businessImpact.dailyCostEstimate
      ),
      confidence: finding.confidence,
      trendDirection: context.trendDirection,
      forecastStatus: context.forecastStatus,
      healthScore: context.healthScore,
      signalSeverity: context.maxSignalSeverity,
      supportingDisciplineCount: finding.supportingDisciplines.length,
    });

    const priority = derivePriorityLevel(score);
    const partial: OperationalQueueItem = {
      id: nextItemId(),
      title: finding.title,
      priority,
      discipline: finding.supportingDisciplines[0] ?? "plant",
      category: deriveCategoryFromLevel(priority),
      description: finding.finding,
      reason: finding.engineeringInterpretation,
      businessImpact: finding.businessImpact,
      riskLevel: deriveRiskFromSeverity(
        finding.priority === "immediate" ? "critical" : "high"
      ),
      confidence: finding.confidence,
      recommendedAction: finding.recommendedAction,
      estimatedDuration: "30–90 minutes",
      requiredSkill: "Reliability Engineer",
      owner: "Utility Supervisor",
      targetWindow: "Next Shift",
      relatedKPIs: finding.supportingKpis,
      relatedCapabilities: finding.supportingCapabilities,
      relatedSignals: finding.supportingSignals,
      relatedEvidence: finding.evidenceList,
      priorityScore: score,
    };

    const { owner, requiredSkill } = assignOwner(partial);
    return { ...partial, owner, requiredSkill };
  });
}

export function buildPriorityQueue(
  items: OperationalQueueItem[]
): OperationalQueueItem[] {
  const { merged } = mergeQueueItems(items);
  return merged.sort((a, b) => b.priorityScore - a.priorityScore);
}

export function splitQueueByCategory(
  queue: OperationalQueueItem[]
): {
  immediate: OperationalQueueItem[];
  today: OperationalQueueItem[];
  nextShift: OperationalQueueItem[];
  maintenance: OperationalQueueItem[];
  observe: OperationalQueueItem[];
  future: OperationalQueueItem[];
} {
  return {
    immediate: queue.filter((i) => i.category === "immediate"),
    today: queue.filter((i) => i.category === "today"),
    nextShift: queue.filter((i) => i.category === "next-shift"),
    maintenance: queue.filter((i) => i.category === "maintenance"),
    observe: queue.filter((i) => i.category === "observe"),
    future: queue.filter((i) => i.category === "future-improvement"),
  };
}

export function findTopOpportunity(
  queue: OperationalQueueItem[]
): OperationalQueueItem | null {
  return (
    queue.find(
      (i) =>
        i.businessImpact?.severityLabel === "Moderate" ||
        i.businessImpact?.annualProjection
    ) ?? queue.find((i) => i.priority === "P6") ?? null
  );
}

export function findTopRisk(
  queue: OperationalQueueItem[]
): OperationalQueueItem | null {
  return (
    queue.find((i) => i.riskLevel === "critical") ??
    queue.find((i) => i.riskLevel === "high") ??
    null
  );
}

export { buildWeightTrace, mergeQueueItems };
