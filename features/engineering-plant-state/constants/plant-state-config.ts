import type { PlantComponentStatus } from "@/features/engineering-plant-state/types/plant-state.types";

/** Health threshold for status mapping. */
export const HEALTH_STATUS_THRESHOLDS = {
  critical: 40,
  warning: 70,
} as const;

/** Confidence threshold for readiness. */
export const CONFIDENCE_READINESS_THRESHOLDS = {
  ready: 75,
  partial: 50,
} as const;

/** Maximum summary lines. */
export const MAX_PLANT_STATE_SUMMARY_LINES = 8;

/** Default plant identifier. */
export const DEFAULT_PLANT_CODE = "PLANT-001";
export const DEFAULT_PLANT_NAME = "Boiler Utility Plant";

/** Status score mapping. */
export const STATUS_PRIORITY: Record<PlantComponentStatus, number> = {
  CRITICAL: 0,
  WARNING: 1,
  OFFLINE: 2,
  STANDBY: 3,
  NORMAL: 4,
};

/** Boiler count for canonical plant model. */
export const CANONICAL_BOILER_COUNT = 3;
