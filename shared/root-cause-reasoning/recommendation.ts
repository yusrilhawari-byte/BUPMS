/**
 * Root cause reasoning recommendation builder.
 * Reuses shared/recommendations contracts — no duplicated logic.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import { attachBusinessImpactFields } from "../recommendations/impact";
import {
  buildPriorityScoreFactors,
  calculateRankingScore,
  severityFromRankingScore,
} from "../recommendations/engineering-order";
import { mapDisciplinePriorityToCategory } from "../recommendations/priority";
import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type {
  ReasoningChainResult,
  RootCauseReasoningRule,
  RootCauseHypothesis,
  NormalizedReasoningContext,
} from "./types";

const GROUP_TO_DISCIPLINE: Record<
  string,
  EngineeringRecommendation["discipline"]
> = {
  "combustion-fuel": "combustion",
  efficiency: "combustion",
  "water-treatment": "water-treatment",
  steam: "steam",
  feedwater: "feedwater",
};

const GROUP_TO_PRIORITY: Record<string, string> = {
  "combustion-fuel": "high",
  efficiency: "high",
  "water-treatment": "medium",
  steam: "immediate",
  feedwater: "medium",
};

let recCounter = 0;

function nextRecId(ruleId: string): string {
  recCounter += 1;
  return `rcr-${ruleId}-${recCounter}`;
}

export function buildReasoningBusinessImpact(
  rule: RootCauseReasoningRule,
  context: NormalizedReasoningContext,
  hypothesis: RootCauseHypothesis | null
): BusinessImpactEstimate {
  const base = context.aggregatedBusinessImpact;
  const severityMap: Record<string, BusinessImpactEstimate["severityLabel"]> = {
    "fuel-cost": "High",
    "fuel-efficiency": "High",
    "steam-availability": "Moderate",
    reliability: "High",
    "water-energy": "Moderate",
    corrosion: "High",
    chemical: "Moderate",
    "water-cost": "Moderate",
  };

  const daily =
    base.dailyCostEstimate && base.dailyCostEstimate > 0
      ? Math.round(base.dailyCostEstimate * 0.25)
      : 500;

  return {
    severityLabel: severityMap[rule.businessImpactCategory] ?? "Moderate",
    resourceImpacts: base.resourceImpacts.slice(0, 2),
    dailyCostEstimate: daily,
    monthlyCostEstimate: daily * 30,
    annualProjection: Math.round(daily * 365 * 0.6),
    currency: base.currency ?? "USD",
    summary: [
      `Root cause reasoning: ${rule.title}.`,
      hypothesis
        ? `Most probable cause: ${hypothesis.causeLabel} (${hypothesis.confidence}%).`
        : "Cause under investigation.",
    ].join(" "),
    isPlaceholder: true,
  };
}

export function buildChainRecommendation(
  rule: RootCauseReasoningRule,
  context: NormalizedReasoningContext,
  hypothesis: RootCauseHypothesis | null,
  degradedRec?: string
): EngineeringRecommendation {
  const discipline =
    GROUP_TO_DISCIPLINE[rule.recommendationGroup] ?? "plant";
  const priority = GROUP_TO_PRIORITY[rule.recommendationGroup] ?? "medium";
  const businessImpact = buildReasoningBusinessImpact(rule, context, hypothesis);
  const impactFields = attachBusinessImpactFields(businessImpact);
  const executionCategory = mapDisciplinePriorityToCategory(priority);

  const actionText =
    degradedRec ??
    hypothesis?.supportingEvidence.find((e) => e.type === "interpretation")
      ?.value ??
    `Address ${hypothesis?.causeLabel ?? rule.title} per engineering verification plan.`;

  const factors = buildPriorityScoreFactors({
    businessImpact,
    relatedSignals: rule.relatedSignals,
    rationale: rule.description,
    confidence: hypothesis?.confidence ?? 50,
    priority,
  });
  const rankingScore = calculateRankingScore(factors);

  return {
    id: nextRecId(rule.id),
    discipline,
    equipmentId: context.equipmentId,
    title: `${rule.title}: ${hypothesis?.causeLabel ?? "Investigate"}`,
    description: actionText,
    reason: hypothesis?.reasoning ?? rule.description,
    severity: severityFromRankingScore(rankingScore),
    priority: executionCategory,
    executionCategory,
    estimatedDuration: "30–90 minutes",
    relatedSignals: rule.relatedSignals,
    relatedEvidence: rule.relatedCapabilities,
    confidence: hypothesis?.confidence ?? 50,
    rankingScore,
    sourceActions: [actionText],
    ...impactFields,
    aiMetadata: {
      assumptions: [
        "Recommendation mapped from root cause reasoning registry.",
        "No formula recalculation — consumes discipline outputs only.",
      ],
      formulaTrace: [`reasoning-rule=${rule.id}`],
      futureReasoning: null,
    },
    historianMetadata: {
      equipmentId: context.equipmentId,
      timestamp: context.timestamp,
    },
  };
}

export function buildRecommendedActions(
  chains: ReasoningChainResult[],
  context: NormalizedReasoningContext
): EngineeringRecommendation[] {
  return chains
    .map((chain) => {
      const rule = { id: chain.ruleId } as RootCauseReasoningRule;
      const topHyp = chain.hypotheses[0] ?? null;
      const degradedRec = context.degradedCapabilities.find((c) =>
        chain.relatedCapabilities.includes(c.capabilityId)
      )?.recommendation;

      return buildChainRecommendation(
        {
          ...rule,
          title: chain.observedProblem,
          description: chain.engineeringRecommendation,
          recommendationGroup: "plant",
          businessImpactCategory: "efficiency",
          relatedSignals: [],
          relatedCapabilities: chain.relatedCapabilities,
        } as RootCauseReasoningRule,
        context,
        topHyp,
        degradedRec
      );
    })
    .sort((a, b) => b.rankingScore - a.rankingScore);
}

export function buildExpectedBusinessBenefit(
  impact: BusinessImpactEstimate
): string {
  if (impact.annualProjection) {
    return `Estimated annual benefit: ${impact.currency} ${impact.annualProjection.toLocaleString()} (placeholder).`;
  }
  return impact.summary;
}
