/**
 * Mission Control and recommendation mapping helpers.
 * Maps EngineeringRecommendation → feedback seed records.
 */

import type { EngineeringRecommendation } from "../recommendations/recommendation";
import type { SavingProjection } from "../business/saving-types";
import { createFeedbackRecord } from "./feedback";
import { compareEffectiveness } from "./effectiveness";
import { isCompletedStatus, isDelayedStatus, isPendingStatus, isRejectedStatus } from "./status";
import type {
  CreateFeedbackInput,
  MissionControlFeedbackView,
  RecommendationFeedback,
} from "./types";

function savingFromRecommendation(
  recommendation: EngineeringRecommendation
): SavingProjection | null {
  if (!recommendation.estimatedBusinessImpact) return null;
  const impact = recommendation.estimatedBusinessImpact;
  return {
    estimates: [],
    totalAnnualSaving: impact.annualProjection,
    currency: impact.currency,
    summary: impact.summary,
    isPlaceholder: impact.isPlaceholder,
  };
}

/** Seed a feedback record from a merged engineering recommendation. */
export function mapRecommendationToFeedbackInput(
  recommendation: EngineeringRecommendation
): CreateFeedbackInput {
  return {
    recommendationId: recommendation.id,
    equipmentId: recommendation.equipmentId,
    discipline: recommendation.discipline,
    status: "generated",
    estimatedBenefit: savingFromRecommendation(recommendation),
    estimatedDuration: recommendation.estimatedDuration,
    notes: recommendation.reason,
  };
}

export function mapRecommendationToFeedback(
  recommendation: EngineeringRecommendation
): RecommendationFeedback {
  return createFeedbackRecord(mapRecommendationToFeedbackInput(recommendation));
}

export function mapRecommendationsToFeedback(
  recommendations: EngineeringRecommendation[]
): RecommendationFeedback[] {
  return recommendations.map(mapRecommendationToFeedback);
}

/** Mission Control action buckets from feedback records. */
export function mapToMissionControlFeedback(
  records: RecommendationFeedback[],
  referenceDate = new Date().toISOString()
): MissionControlFeedbackView {
  const completedActions = records.filter(
    (r) => isCompletedStatus(r.status) || r.status === "verified"
  );
  const pendingActions = records.filter((r) => isPendingStatus(r.status));
  const rejectedActions = records.filter((r) => isRejectedStatus(r.status));
  const delayedActions = records.filter((r) =>
    isDelayedStatus(r.status, r.executionDate, referenceDate)
  );
  const mostEffectiveActions = [...records]
    .filter((r) => r.effectiveness !== "unknown")
    .sort((a, b) => compareEffectiveness(b.effectiveness, a.effectiveness))
    .slice(0, 5);

  return {
    completedActions,
    pendingActions,
    rejectedActions,
    delayedActions,
    mostEffectiveActions,
  };
}
