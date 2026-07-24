/**
 * Explainability query API.
 */

import { buildEngineeringExplanation as buildExplanationCore } from "./explanation-builder";
import { findConfidenceBreakdown } from "./confidence-breakdown";
import { findEvidence } from "./evidence-chain";
import {
  findAlternativeCauses as findAlternatives,
  findPrimaryCause,
} from "./alternative-causes";
import { findRuleTrace } from "./rule-trace";
import type {
  EngineeringExplanation,
  EngineeringExplanationInput,
  EvidenceChainItem,
  MatchedRuleExplanation,
  AlternativeCauseExplanation,
  ExplainabilityConfidenceFactor,
} from "./types";

let lastExplanation: EngineeringExplanation | null = null;

function cacheExplanation(result: EngineeringExplanation): EngineeringExplanation {
  lastExplanation = result;
  return result;
}

export function buildEngineeringExplanationQuery(
  input: EngineeringExplanationInput
): EngineeringExplanation {
  return cacheExplanation(buildExplanationCore(input));
}

function buildAndCache(input: EngineeringExplanationInput): EngineeringExplanation {
  return cacheExplanation(buildExplanationCore(input));
}

export { buildAndCache as buildEngineeringExplanation };

function requireExplanation(
  explanation?: EngineeringExplanation
): EngineeringExplanation {
  const e = explanation ?? lastExplanation;
  if (!e) {
    throw new Error(
      "No engineering explanation available. Call buildEngineeringExplanation() first."
    );
  }
  return e;
}

export function findEvidenceQuery(
  explanation?: EngineeringExplanation,
  type?: string
): EvidenceChainItem[] {
  const e = requireExplanation(explanation);
  return findEvidence(e.supportingEvidence, e.contradictingEvidence, type);
}

export function findRuleTraceQuery(
  explanation?: EngineeringExplanation
): MatchedRuleExplanation[] {
  const e = requireExplanation(explanation);
  return findRuleTrace(e.matchedRules);
}

export function findAlternativeCausesQuery(
  explanation?: EngineeringExplanation
): AlternativeCauseExplanation[] {
  const e = requireExplanation(explanation);
  return findAlternatives(e.alternativeCauses);
}

export function findConfidenceBreakdownQuery(
  explanation?: EngineeringExplanation
): ExplainabilityConfidenceFactor[] {
  const e = requireExplanation(explanation);
  return findConfidenceBreakdown(e.confidenceBreakdown);
}

export function findPrimaryCauseQuery(
  explanation?: EngineeringExplanation
): AlternativeCauseExplanation | null {
  const e = requireExplanation(explanation);
  return findPrimaryCause(e.alternativeCauses);
}
