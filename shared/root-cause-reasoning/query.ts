/**
 * Root Cause Reasoning query API.
 */

import { runRootCauseReasoning } from "./reasoning-engine";
import type {
  EvidenceAttachment,
  RootCauseReasoningInput,
  RootCauseReasoningResult,
  VerificationStep,
} from "./types";
import type { EngineeringRecommendation } from "../recommendations/recommendation";

let lastResult: RootCauseReasoningResult | null = null;

export function runRootCauseReasoningQuery(
  input: RootCauseReasoningInput
): RootCauseReasoningResult {
  const result = runRootCauseReasoning(input);
  lastResult = result;
  return result;
}

function requireResult(
  result?: RootCauseReasoningResult
): RootCauseReasoningResult {
  const r = result ?? lastResult;
  if (!r) {
    throw new Error(
      "No root cause reasoning result available. Call runRootCauseReasoning() first."
    );
  }
  return r;
}

export function findMostProbableCause(
  result?: RootCauseReasoningResult
): string {
  const r = requireResult(result);
  return r.overallRootCause;
}

export function findAlternativeCauses(
  result?: RootCauseReasoningResult
): string[] {
  const r = requireResult(result);
  return r.alternativeCauses;
}

export function findSupportingEvidence(
  result?: RootCauseReasoningResult
): EvidenceAttachment[] {
  const r = requireResult(result);
  return r.supportingEvidence;
}

export function findContradictingEvidence(
  result?: RootCauseReasoningResult
): EvidenceAttachment[] {
  const r = requireResult(result);
  return r.contradictingEvidence;
}

export function findVerificationPlan(
  result?: RootCauseReasoningResult
): VerificationStep[] {
  const r = requireResult(result);
  return r.verificationPlan;
}

export function findRecommendedActions(
  result?: RootCauseReasoningResult
): EngineeringRecommendation[] {
  const r = requireResult(result);
  return r.recommendedActions;
}

export function findReasoningTrace(
  result?: RootCauseReasoningResult
): string[] {
  const r = requireResult(result);
  return r.reasoningTrace;
}

export { runRootCauseReasoning };
