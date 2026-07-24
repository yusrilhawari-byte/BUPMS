import type { OptimizationPriorityLevel } from "@/features/engineering-ai-optimization/types/optimization.types";

/** Default base weights per layer. */
export const DEFAULT_LAYER_WEIGHTS = {
  KNOWLEDGE: 0.25,
  RECOMMENDATION: 0.25,
  PREDICTION: 0.25,
  DECISION: 0.25,
} as const;

/** Priority level scores for ranking. */
export const PRIORITY_LEVEL_SCORE: Record<OptimizationPriorityLevel, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Optimization factor bounds. */
export const OPTIMIZATION_FACTOR_BOUNDS = {
  min: 0.05,
  max: 0.5,
  default: 0.15,
} as const;

/** Optimization readiness thresholds. */
export const OPTIMIZATION_READINESS_THRESHOLDS = {
  ready: 70,
  partial: 40,
} as const;

/** Maximum summary lines. */
export const MAX_OPTIMIZATION_SUMMARY_LINES = 8;

/** Weight adjustment cap. */
export const WEIGHT_OPTIMIZATION_CAP = 0.12;

/** Confidence optimization factor. */
export const CONFIDENCE_OPTIMIZATION_FACTOR = 0.12;

/** Resource allocation bounds (percentage). */
export const RESOURCE_ALLOCATION_BOUNDS = {
  min: 5,
  max: 95,
} as const;

/** Enterprise optimization score weights. */
export const ENTERPRISE_SCORE_WEIGHTS = {
  recommendation: 0.15,
  prediction: 0.15,
  decision: 0.15,
  priority: 0.1,
  weight: 0.1,
  confidence: 0.1,
  resource: 0.15,
  risk: 0.1,
} as const;

/** Strategy type impact multipliers. */
export const STRATEGY_IMPACT_MULTIPLIERS = {
  FUEL: 0.85,
  RELIABILITY: 0.95,
  AVAILABILITY: 0.9,
  MAINTENANCE: 0.88,
  SAFETY: 1.0,
  PRODUCTION: 0.92,
} as const;
