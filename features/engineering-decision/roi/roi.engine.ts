import type { DecisionEvaluationContext } from "@/features/engineering-decision/types/decision.types";
import {
  PAYBACK_LABELS,
  ROI_IMMEDIATE_THRESHOLD,
  ROI_PLANNED_THRESHOLD,
  ROI_RISK_ACCEPTANCE_THRESHOLD,
} from "@/features/engineering-decision/constants/decision-config";
import { clamp } from "@/features/engineering-decision/shared/validation.helper";

export type RoiResult = {
  estimatedROI: number;
  paybackPeriod: string;
  netBenefit: number;
};

/** Computes ROI percentage from saving and cost. */
export function computeROI(estimatedSaving: number, estimatedCost: number): number {
  if (estimatedCost <= 0) return estimatedSaving > 0 ? 999 : 0;
  const roi = ((estimatedSaving - estimatedCost) / estimatedCost) * 100;
  return Math.round(clamp(roi, -100, 999) * 100) / 100;
}

/** Estimates payback period from saving and cost. */
export function estimatePaybackPeriod(estimatedSaving: number, estimatedCost: number): string {
  if (estimatedSaving <= 0) return PAYBACK_LABELS.extended;
  const months = (estimatedCost / estimatedSaving) * 12;
  if (months <= 3) return PAYBACK_LABELS.immediate;
  if (months <= 6) return PAYBACK_LABELS.short;
  if (months <= 12) return PAYBACK_LABELS.medium;
  if (months <= 24) return PAYBACK_LABELS.long;
  return PAYBACK_LABELS.extended;
}

/** Computes full ROI result from evaluation context. */
export function evaluateROI(context: DecisionEvaluationContext): RoiResult {
  const estimatedROI = computeROI(context.estimatedSaving, context.estimatedCost);
  const paybackPeriod = estimatePaybackPeriod(context.estimatedSaving, context.estimatedCost);
  const netBenefit = context.estimatedSaving - context.estimatedCost;

  return { estimatedROI, paybackPeriod, netBenefit };
}

/** Classifies ROI tier for queue placement. */
export function classifyROITier(roi: number): "immediate" | "planned" | "deferred" | "risk" {
  if (roi >= ROI_IMMEDIATE_THRESHOLD) return "immediate";
  if (roi >= ROI_PLANNED_THRESHOLD) return "planned";
  if (roi >= ROI_RISK_ACCEPTANCE_THRESHOLD) return "deferred";
  return "risk";
}

export const roiEngine = {
  compute: computeROI,
  payback: estimatePaybackPeriod,
  evaluate: evaluateROI,
  classify: classifyROITier,
};
