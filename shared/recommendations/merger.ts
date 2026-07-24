/**
 * Cross-discipline recommendation merger.
 * Produces executive action list for Mission Control and reporting.
 */

import { deduplicateRecommendations } from "./deduplicator";
import { mapDisciplineBundlesToRecommendations } from "./mapping";
import {
  isImmediatePriority,
  isMaintenancePriority,
} from "./priority";
import type {
  EngineeringRecommendation,
  ExecutiveRecommendationList,
  RecommendationMergerInput,
} from "./recommendation";

function sortByRanking(
  recommendations: EngineeringRecommendation[]
): EngineeringRecommendation[] {
  return [...recommendations].sort((a, b) => b.rankingScore - a.rankingScore);
}

function selectTopOpportunity(
  recommendations: EngineeringRecommendation[]
): EngineeringRecommendation | null {
  const withSavings = recommendations.filter(
    (r) => r.estimatedCostSaving || r.estimatedEnergySaving
  );
  if (withSavings.length === 0) return null;
  return sortByRanking(withSavings)[0];
}

function selectHighestRisk(
  recommendations: EngineeringRecommendation[]
): EngineeringRecommendation | null {
  const risky = recommendations.filter(
    (r) =>
      r.severity === "critical" ||
      r.severity === "high" ||
      r.estimatedDowntimeRisk === "critical" ||
      r.estimatedDowntimeRisk === "high"
  );
  if (risky.length === 0) return sortByRanking(recommendations)[0] ?? null;
  return sortByRanking(risky)[0];
}

/**
 * Merge recommendations from all engineering disciplines.
 * Deterministic: deduplicate → rank → categorize → output executive list.
 */
export function mergeDisciplineRecommendations(
  input: RecommendationMergerInput
): ExecutiveRecommendationList {
  const raw = mapDisciplineBundlesToRecommendations(input.disciplines);
  const rawCount = raw.length;
  const deduplicated = deduplicateRecommendations(raw);
  const sorted = sortByRanking(deduplicated);

  const maxTop = input.maxTopActions ?? 5;
  const topActions = sorted.slice(0, maxTop);
  const immediateActions = sorted.filter((r) =>
    isImmediatePriority(r.executionCategory)
  );
  const maintenanceActions = sorted.filter((r) =>
    isMaintenancePriority(r.executionCategory)
  );

  return {
    topActions,
    topOpportunity: selectTopOpportunity(sorted),
    highestRisk: selectHighestRisk(sorted),
    immediateActions,
    maintenanceActions,
    allRecommendations: sorted,
    mergedCount: sorted.length,
    deduplicatedCount: rawCount - sorted.length,
  };
}

/**
 * Map executive list to Mission Control action strings.
 */
export function mapToMissionControlActions(
  result: ExecutiveRecommendationList
): {
  topFive: string[];
  topOpportunity: string | null;
  highestRisk: string | null;
  immediate: string[];
  maintenance: string[];
} {
  return {
    topFive: result.topActions.map((r) => `${r.title}: ${r.description}`),
    topOpportunity: result.topOpportunity
      ? `${result.topOpportunity.title}: ${result.topOpportunity.description}`
      : null,
    highestRisk: result.highestRisk
      ? `${result.highestRisk.title} — ${result.highestRisk.reason}`
      : null,
    immediate: result.immediateActions.map((r) => r.title),
    maintenance: result.maintenanceActions.map((r) => r.title),
  };
}
