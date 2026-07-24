/**
 * Situation Awareness query API.
 */

import { runSituationAwareness } from "./engine";
import type {
  AttentionArea,
  SituationAwarenessInput,
  SituationAwarenessResult,
  SituationRiskLevel,
} from "./types";

let lastResult: SituationAwarenessResult | null = null;

export function runSituationAwarenessQuery(
  input: SituationAwarenessInput
): SituationAwarenessResult {
  const result = runSituationAwareness(input);
  lastResult = result;
  return result;
}

function requireResult(
  result?: SituationAwarenessResult
): SituationAwarenessResult {
  const r = result ?? lastResult;
  if (!r) {
    throw new Error(
      "No situation awareness result available. Call runSituationAwareness() first."
    );
  }
  return r;
}

export function getSituation(
  result?: SituationAwarenessResult
): SituationAwarenessResult["overallSituation"] {
  return requireResult(result).overallSituation;
}

export function getAttentionAreas(
  result?: SituationAwarenessResult
): AttentionArea[] {
  return requireResult(result).attentionArea;
}

export function getCurrentRisk(
  result?: SituationAwarenessResult
): SituationRiskLevel {
  return requireResult(result).riskLevel;
}

export function getShiftFocus(
  result?: SituationAwarenessResult
): string | null {
  return requireResult(result).shiftFocus;
}

export { runSituationAwareness };
