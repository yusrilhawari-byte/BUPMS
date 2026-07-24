/** Promotion confidence boost default. */
export const DEFAULT_PROMOTION_BOOST = 10;

/** Retirement failure rate threshold. */
export const RETIREMENT_FAILURE_THRESHOLD = 0.35;

/** Confidence calibration bounds. */
export const CONFIDENCE_BOUNDS = {
  min: 0,
  max: 100,
} as const;

/** Knowledge ranking weights. */
export const KNOWLEDGE_RANK_WEIGHTS = {
  confidence: 0.35,
  effectiveness: 0.3,
  successRate: 0.2,
  maturity: 0.15,
} as const;

/** Evolution stability thresholds. */
export const EVOLUTION_THRESHOLDS = {
  mature: 80,
  active: 60,
  declining: 40,
} as const;

/** Version increment format. */
export const VERSION_PREFIX = "v";

/** Maximum summary lines. */
export const MAX_REINJECTION_SUMMARY_LINES = 6;

/** Minimum lessons for promotion. */
export const MIN_LESSONS_FOR_PROMOTION = 1;

/** Learning score promotion threshold. */
export const LEARNING_SCORE_PROMOTION_THRESHOLD = 70;

/** SOP high-priority retirement trigger. */
export const SOP_RETIREMENT_PRIORITY = "HIGH";
