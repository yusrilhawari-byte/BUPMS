/**
 * Overall situation determination — registry driven.
 */

import { resolveOverallSituation } from "./registry";
import type { NormalizedSituationContext, OverallSituation } from "./types";

export function determineOverallSituation(
  context: NormalizedSituationContext,
  hasOpportunity: boolean
): { situation: OverallSituation; ruleId: string } {
  return resolveOverallSituation(
    context.executiveStatus,
    context.operationalStatus,
    context.trendDirection,
    context.forecastStatus,
    context.requiresImmediateAction,
    hasOpportunity
  );
}
