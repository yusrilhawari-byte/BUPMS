/**
 * Stability interpretation — registry driven.
 */

import { resolveStability } from "./registry";
import type { NormalizedSituationContext, StabilityLevel } from "./types";

export function determineStability(
  context: NormalizedSituationContext
): { stability: StabilityLevel; ruleId: string } {
  return resolveStability(
    context.trendDirection,
    context.forecastStatus,
    context.healthStatus
  );
}
