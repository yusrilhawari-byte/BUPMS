import type { AdaptivePriorityLevel } from "@/features/engineering-adaptive-intelligence/types/adaptive.types";

/** Default base weights per layer. */
export const DEFAULT_LAYER_WEIGHTS = {
  KNOWLEDGE: 0.25,
  RECOMMENDATION: 0.25,
  PREDICTION: 0.25,
  DECISION: 0.25,
} as const;

/** Priority level scores for ranking. */
export const PRIORITY_LEVEL_SCORE: Record<AdaptivePriorityLevel, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Learning rate bounds. */
export const LEARNING_RATE_BOUNDS = {
  min: 0.01,
  max: 0.5,
  default: 0.1,
} as const;

/** Adaptive readiness thresholds. */
export const ADAPTIVE_READINESS_THRESHOLDS = {
  ready: 70,
  partial: 40,
} as const;

/** Maximum summary lines. */
export const MAX_ADAPTIVE_SUMMARY_LINES = 6;

/** Behavior pattern minimum frequency. */
export const BEHAVIOR_MIN_FREQUENCY = 2;

/** Plant maturity weight factors. */
export const PLANT_MATURITY_WEIGHTS = {
  promotion: 0.3,
  evolution: 0.3,
  confidence: 0.2,
  stability: 0.2,
} as const;

/** Confidence adaptation factor. */
export const CONFIDENCE_ADAPTATION_FACTOR = 0.15;

/** Weight adjustment cap. */
export const WEIGHT_ADJUSTMENT_CAP = 0.15;
