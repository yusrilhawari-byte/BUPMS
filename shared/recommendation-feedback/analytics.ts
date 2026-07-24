/**
 * Recommendation feedback analytics API.
 * Aggregates recorded feedback — no duplicated business estimation logic.
 */

import {
  EFFECTIVENESS_SCORE,
  scoreToEffectiveness,
} from "./effectiveness";
import { isCompletedStatus, isRejectedStatus } from "./status";
import type {
  FeedbackAnalyticsResult,
  RecommendationFeedback,
  RecommendationEffectiveness,
} from "./types";

const DEFAULT_CURRENCY = "USD";

function parseDurationMinutes(duration: string | null): number | null {
  if (!duration) return null;
  const hours = duration.match(/(\d+(?:\.\d+)?)\s*h(?:ours?)?/i);
  if (hours) return Math.round(parseFloat(hours[1]) * 60);
  const minutes = duration.match(/(\d+)\s*m(?:in(?:utes?)?)?/i);
  if (minutes) return parseInt(minutes[1], 10);
  const numeric = duration.match(/^(\d+(?:\.\d+)?)$/);
  if (numeric) return Math.round(parseFloat(numeric[1]));
  return null;
}

function sumBusinessImpact(
  records: RecommendationFeedback[],
  field: "estimated" | "actual"
): number | null {
  let total = 0;
  let hasValue = false;
  for (const record of records) {
    if (field === "estimated") {
      const est = record.estimatedBenefit?.totalAnnualSaving;
      if (est != null) {
        total += est;
        hasValue = true;
      }
    } else {
      const actual =
        record.actualBenefit?.totalAnnualSaving ??
        record.businessResult?.actualImpact?.annualProjection;
      if (actual != null) {
        total += actual;
        hasValue = true;
      }
    }
  }
  return hasValue ? total : null;
}

/** Completed + verified / actionable records (excludes rejected and expired). */
export function calculateCompletionRate(
  records: RecommendationFeedback[]
): number {
  if (records.length === 0) return 0;
  const actionable = records.filter(
    (r) => !isRejectedStatus(r.status) && r.status !== "expired"
  );
  if (actionable.length === 0) return 0;
  const completed = actionable.filter((r) => isCompletedStatus(r.status));
  return completed.length / actionable.length;
}

/** Mean actual execution duration in minutes from recorded feedback. */
export function calculateAverageExecutionTime(
  records: RecommendationFeedback[]
): number | null {
  const durations = records
    .map((r) => parseDurationMinutes(r.actualDuration))
    .filter((d): d is number => d !== null);
  if (durations.length === 0) return null;
  return durations.reduce((sum, d) => sum + d, 0) / durations.length;
}

/** Mean effectiveness score from classified feedback records. */
export function calculateRecommendationEffectiveness(
  records: RecommendationFeedback[]
): {
  averageScore: number | null;
  dominantLevel: RecommendationEffectiveness;
  byLevel: Record<RecommendationEffectiveness, number>;
} {
  const byLevel: Record<RecommendationEffectiveness, number> = {
    unknown: 0,
    "very-low": 0,
    low: 0,
    medium: 0,
    high: 0,
    "very-high": 0,
  };

  if (records.length === 0) {
    return { averageScore: null, dominantLevel: "unknown", byLevel };
  }

  let totalScore = 0;
  for (const record of records) {
    byLevel[record.effectiveness] += 1;
    totalScore += EFFECTIVENESS_SCORE[record.effectiveness];
  }

  const averageScore = totalScore / records.length;
  const dominantLevel = scoreToEffectiveness(averageScore);

  return { averageScore, dominantLevel, byLevel };
}

/** Total estimated vs actual business benefit from recorded projections. */
export function calculateBusinessBenefit(
  records: RecommendationFeedback[]
): {
  estimated: number | null;
  actual: number | null;
  realizationRate: number | null;
  currency: string;
} {
  const estimated = sumBusinessImpact(records, "estimated");
  const actual = sumBusinessImpact(records, "actual");
  const realizationRate =
    estimated !== null && actual !== null && estimated > 0
      ? actual / estimated
      : null;

  const currency =
    records.find((r) => r.estimatedBenefit?.currency)?.estimatedBenefit?.currency ??
    records.find((r) => r.actualBenefit?.currency)?.actualBenefit?.currency ??
    DEFAULT_CURRENCY;

  return { estimated, actual, realizationRate, currency };
}

/** Engineering improvement rate from recorded engineering outcomes. */
export function calculateEngineeringBenefit(
  records: RecommendationFeedback[]
): {
  improved: number;
  unchanged: number;
  degraded: number;
  unknown: number;
  improvementRate: number | null;
} {
  const counts = { improved: 0, unchanged: 0, degraded: 0, unknown: 0 };

  for (const record of records) {
    const outcome = record.engineeringResult?.outcome ?? "unknown";
    counts[outcome] += 1;
  }

  const known = counts.improved + counts.unchanged + counts.degraded;
  const improvementRate = known > 0 ? counts.improved / known : null;

  return { ...counts, improvementRate };
}

/** Full analytics snapshot for executive and reliability reporting. */
export function calculateFeedbackAnalytics(
  records: RecommendationFeedback[]
): FeedbackAnalyticsResult {
  const completionRate = calculateCompletionRate(records);
  const averageExecutionTimeMinutes = calculateAverageExecutionTime(records);
  const effectiveness = calculateRecommendationEffectiveness(records);
  const business = calculateBusinessBenefit(records);
  const engineering = calculateEngineeringBenefit(records);

  return {
    totalRecords: records.length,
    completionRate,
    averageExecutionTimeMinutes,
    averageEffectivenessScore: effectiveness.averageScore,
    dominantEffectiveness: effectiveness.dominantLevel,
    totalEstimatedBusinessBenefit: business.estimated,
    totalActualBusinessBenefit: business.actual,
    businessBenefitRealizationRate: business.realizationRate,
    engineeringImprovementRate: engineering.improvementRate,
    currency: business.currency,
  };
}
