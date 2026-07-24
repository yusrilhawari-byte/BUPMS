/**
 * Recommendation deduplication — deterministic merge of similar actions.
 */

import { findMergeGroupForAction } from "./registry";
import type { EngineeringRecommendation } from "./recommendation";
import {
  comparePriority,
  mapDisciplinePriorityToCategory,
} from "./priority";
import { calculateRankingScore, severityFromRankingScore } from "./engineering-order";
import { attachBusinessImpactFields } from "./impact";

function extractTitle(action: string): string {
  const colonIdx = action.indexOf(":");
  if (colonIdx > 0 && colonIdx < 60) {
    return action.slice(0, colonIdx).trim();
  }
  return action.slice(0, 80).trim();
}

function extractDescription(action: string): string {
  const colonIdx = action.indexOf(":");
  if (colonIdx > 0) {
    return action.slice(colonIdx + 1).trim();
  }
  return action;
}

function pickHigherSeverity(
  a: EngineeringRecommendation["severity"],
  b: EngineeringRecommendation["severity"]
): EngineeringRecommendation["severity"] {
  const order = ["informational", "low", "medium", "high", "critical"];
  return order.indexOf(a) >= order.indexOf(b) ? a : b;
}

function pickHigherPriority(
  a: EngineeringRecommendation["priority"],
  b: EngineeringRecommendation["priority"]
): EngineeringRecommendation["priority"] {
  return comparePriority(a, b) <= 0 ? a : b;
}

function mergeTwo(
  target: EngineeringRecommendation,
  source: EngineeringRecommendation
): EngineeringRecommendation {
  const mergedIds = [
    ...(target.mergedFrom ?? [target.id]),
    source.id,
  ];

  return {
    ...target,
    severity: pickHigherSeverity(target.severity, source.severity),
    priority: pickHigherPriority(target.priority, source.priority),
    executionCategory: pickHigherPriority(target.executionCategory, source.executionCategory),
    confidence: Math.round((target.confidence + source.confidence) / 2),
    rankingScore: Math.max(target.rankingScore, source.rankingScore),
    relatedSignals: [...new Set([...target.relatedSignals, ...source.relatedSignals])],
    relatedEvidence: [...new Set([...target.relatedEvidence, ...source.relatedEvidence])],
    sourceActions: [...new Set([...(target.sourceActions ?? []), ...(source.sourceActions ?? [source.description])])],
    mergedFrom: mergedIds,
    reason: [target.reason, source.reason].filter(Boolean).join(" "),
    estimatedBusinessImpact:
      target.estimatedBusinessImpact ?? source.estimatedBusinessImpact,
    estimatedEngineeringRisk: pickHigherSeverity(
      target.estimatedEngineeringRisk,
      source.estimatedEngineeringRisk
    ),
    estimatedDowntimeRisk: pickHigherSeverity(
      target.estimatedDowntimeRisk,
      source.estimatedDowntimeRisk
    ),
    estimatedCostSaving: target.estimatedCostSaving ?? source.estimatedCostSaving,
    estimatedEnergySaving: target.estimatedEnergySaving ?? source.estimatedEnergySaving,
    estimatedProductionImpact:
      target.estimatedProductionImpact ?? source.estimatedProductionImpact,
  };
}

/**
 * Deduplicate recommendations by merge group registry.
 * Same engineering issue → single merged executive recommendation.
 */
export function deduplicateRecommendations(
  recommendations: EngineeringRecommendation[]
): EngineeringRecommendation[] {
  const ungrouped: EngineeringRecommendation[] = [];
  const groupMap = new Map<string, EngineeringRecommendation>();

  for (const rec of recommendations) {
    const group = findMergeGroupForAction(
      `${rec.title} ${rec.description}`,
      rec.discipline
    );

    if (!group) {
      ungrouped.push(rec);
      continue;
    }

    const existing = groupMap.get(group.id);
    if (!existing) {
      groupMap.set(group.id, {
        ...rec,
        id: `merged-${group.id}`,
        title: group.mergedTitle,
        description: group.mergedDescription,
        discipline: group.primaryDiscipline as EngineeringRecommendation["discipline"],
        mergedFrom: [rec.id],
        sourceActions: [rec.description],
      });
    } else {
      groupMap.set(group.id, mergeTwo(existing, rec));
    }
  }

  return [...groupMap.values(), ...ungrouped];
}

export { extractTitle, extractDescription };
