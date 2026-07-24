import type { DecisionPriority, DecisionUrgency } from "@/features/engineering-decision/types/decision.types";

/** Priority numeric weights. */
export const DECISION_PRIORITY_WEIGHT: Record<DecisionPriority, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Urgency numeric scores. */
export const DECISION_URGENCY_SCORE: Record<DecisionUrgency, number> = {
  IMMEDIATE: 100,
  TODAY: 85,
  THIS_WEEK: 65,
  PLANNED: 45,
  DEFERRED: 25,
  ACCEPTED_RISK: 10,
};

/** Ranking weights: Priority × ROI × Confidence × Urgency. */
export const DECISION_RANK_WEIGHTS = {
  priority: 0.3,
  roi: 0.3,
  confidence: 0.2,
  urgency: 0.2,
} as const;

/** ROI threshold for immediate action. */
export const ROI_IMMEDIATE_THRESHOLD = 150;

/** ROI threshold for planned action. */
export const ROI_PLANNED_THRESHOLD = 50;

/** ROI threshold below which risk may be accepted. */
export const ROI_RISK_ACCEPTANCE_THRESHOLD = 25;

/** Payback period labels by months. */
export const PAYBACK_LABELS = {
  immediate: "< 3 months",
  short: "3–6 months",
  medium: "6–12 months",
  long: "12–24 months",
  extended: "> 24 months",
} as const;

/** Maximum executive summary lines. */
export const MAX_DECISION_SUMMARY_LINES = 5;

/** Default implementation cost multiplier when not specified. */
export const DEFAULT_COST_MULTIPLIER = 1.0;
