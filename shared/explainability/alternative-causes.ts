/**
 * Alternative causes and rejection reasoning builder.
 */

import type {
  AlternativeCauseExplanation,
  EngineeringExplanationInput,
  RejectedReason,
} from "./types";

export function buildAlternativeCauses(
  input: EngineeringExplanationInput
): AlternativeCauseExplanation[] {
  const { rootCauseReasoning: rcr } = input;
  const alternatives: AlternativeCauseExplanation[] = [];

  const topChain = rcr.reasoningChains[0];
  const primaryCause = topChain?.mostProbableCause ?? rcr.overallRootCause;

  if (topChain) {
    alternatives.push({
      causeLabel: topChain.mostProbableCause,
      probability: topChain.confidence,
      rank: 1,
      rejectionReason: "Selected as primary — highest confidence hypothesis.",
      missingEvidence: [],
      isPrimary: true,
    });

    for (const hyp of topChain.hypotheses.slice(1)) {
      const missing = hyp.contradictingEvidence.map((e) => e.label);
      alternatives.push({
        causeLabel: hyp.causeLabel,
        probability: hyp.confidence,
        rank: hyp.rank,
        rejectionReason:
          hyp.confidence < topChain.confidence
            ? `Lower confidence (${hyp.confidence}% vs ${topChain.confidence}%) — ${hyp.reasoning}`
            : hyp.reasoning,
        missingEvidence:
          missing.length > 0
            ? missing
            : ["Insufficient supporting capability or signal evidence."],
        isPrimary: false,
      });
    }
  }

  for (const chain of rcr.reasoningChains.slice(1)) {
    const topHyp = chain.hypotheses[0];
    if (!topHyp) continue;
    alternatives.push({
      causeLabel: `${chain.observedProblem}: ${topHyp.causeLabel}`,
      probability: topHyp.confidence,
      rank: alternatives.length + 1,
      rejectionReason: `Secondary problem chain — ${chain.observedProblem} ranked below ${topChain?.observedProblem ?? "primary"}.`,
      missingEvidence: topHyp.contradictingEvidence.map((e) => e.label),
      isPrimary: false,
    });
  }

  for (const alt of rcr.alternativeCauses) {
    if (!alternatives.some((a) => a.causeLabel === alt)) {
      alternatives.push({
        causeLabel: alt,
        probability: 40,
        rank: alternatives.length + 1,
        rejectionReason: "Listed as alternative from reasoning engine aggregation.",
        missingEvidence: ["Cross-chain evidence not sufficient for primary selection."],
        isPrimary: false,
      });
    }
  }

  return alternatives.sort((a, b) => a.rank - b.rank);
}

export function buildRejectedReasons(
  alternatives: AlternativeCauseExplanation[]
): RejectedReason[] {
  return alternatives
    .filter((a) => !a.isPrimary)
    .map((a) => ({
      causeLabel: a.causeLabel,
      reason: a.rejectionReason,
      missingEvidence: a.missingEvidence,
    }));
}

export function findAlternativeCauses(
  alternatives: AlternativeCauseExplanation[]
): AlternativeCauseExplanation[] {
  return alternatives.filter((a) => !a.isPrimary);
}

export function findPrimaryCause(
  alternatives: AlternativeCauseExplanation[]
): AlternativeCauseExplanation | null {
  return alternatives.find((a) => a.isPrimary) ?? alternatives[0] ?? null;
}
