/**
 * Maps discipline recommendation bundles to unified EngineeringRecommendation.
 */

import { attachBusinessImpactFields } from "./impact";
import {
  buildPriorityScoreFactors,
  calculateRankingScore,
  severityFromRankingScore,
} from "./engineering-order";
import { mapDisciplinePriorityToCategory } from "./priority";
import type {
  DisciplineRecommendationBundle,
  EngineeringRecommendation,
} from "./recommendation";
import { extractDescription, extractTitle } from "./deduplicator";

let recommendationCounter = 0;

function nextId(discipline: string, suffix: string): string {
  recommendationCounter += 1;
  return `rec-${discipline}-${suffix}-${recommendationCounter}`;
}

function mapActionToRecommendation(
  bundle: DisciplineRecommendationBundle,
  action: string,
  suffix: string,
  isPrimary: boolean
): EngineeringRecommendation {
  const executionCategory = mapDisciplinePriorityToCategory(bundle.priority);
  const factors = buildPriorityScoreFactors({
    disciplineStatus: bundle.overallStatus,
    businessImpact: bundle.businessImpact,
    relatedSignals: bundle.relatedSignals,
    rationale: bundle.rationale,
    confidence: bundle.confidence,
    priority: bundle.priority,
  });
  const rankingScore = calculateRankingScore(factors);
  const impactFields = attachBusinessImpactFields(
    bundle.businessImpact,
    bundle.overallStatus
  );

  return {
    id: nextId(bundle.disciplineId, suffix),
    discipline: bundle.disciplineId,
    equipmentId: bundle.equipmentId,
    title: extractTitle(action),
    description: extractDescription(action),
    reason: bundle.rationale,
    severity: severityFromRankingScore(rankingScore),
    priority: executionCategory,
    executionCategory,
    estimatedDuration: isPrimary ? "30–60 minutes" : "20–30 minutes",
    relatedSignals: bundle.relatedSignals ?? [],
    relatedEvidence: bundle.relatedEvidence ?? [],
    confidence: bundle.confidence,
    rankingScore,
    sourceActions: [action],
    estimatedEnergySaving:
      impactFields.estimatedEnergySaving ??
      (bundle.potentialSaving ? bundle.potentialSaving : null),
    estimatedCostSaving: impactFields.estimatedCostSaving,
    estimatedProductionImpact: impactFields.estimatedProductionImpact,
    estimatedBusinessImpact: impactFields.estimatedBusinessImpact,
    estimatedEngineeringRisk: impactFields.estimatedEngineeringRisk,
    estimatedDowntimeRisk: impactFields.estimatedDowntimeRisk,
    aiMetadata: {
      assumptions: ["Deterministic merger — no AI reasoning applied."],
      formulaTrace: [`priority-score=${rankingScore}`],
      futureReasoning: null,
    },
    historianMetadata: bundle.historianMetadata,
  };
}

export function mapDisciplineBundleToRecommendations(
  bundle: DisciplineRecommendationBundle
): EngineeringRecommendation[] {
  const recommendations: EngineeringRecommendation[] = [];

  if (bundle.primaryAction) {
    recommendations.push(
      mapActionToRecommendation(bundle, bundle.primaryAction, "primary", true)
    );
  }

  bundle.secondaryActions.forEach((action, index) => {
    if (action && action !== bundle.primaryAction) {
      recommendations.push(
        mapActionToRecommendation(bundle, action, `secondary-${index}`, false)
      );
    }
  });

  bundle.capabilityActions?.forEach((cap, index) => {
    const action = cap.action || cap.title;
    if (
      action &&
      !recommendations.some((r) => r.description.includes(action))
    ) {
      recommendations.push(
        mapActionToRecommendation(
          { ...bundle, rationale: cap.observation ?? bundle.rationale },
          action,
          `cap-${cap.capabilityId}-${index}`,
          false
        )
      );
    }
  });

  return recommendations;
}

export function mapDisciplineBundlesToRecommendations(
  bundles: DisciplineRecommendationBundle[]
): EngineeringRecommendation[] {
  return bundles.flatMap(mapDisciplineBundleToRecommendations);
}

/** Reset counter for deterministic tests. */
export function resetRecommendationIdCounter(): void {
  recommendationCounter = 0;
}
