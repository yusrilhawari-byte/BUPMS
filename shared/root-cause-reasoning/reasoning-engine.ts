/**
 * Root Cause Reasoning Engine orchestrator.
 */

import { buildOverallConfidenceBreakdown } from "./confidence";
import { aggregateEvidence } from "./evidence";
import {
  evaluateAllActivations,
  generateHypotheses,
  getMostProbableHypothesis,
} from "./hypothesis";
import { normalizeReasoningInput } from "./mapping";
import { ROOT_CAUSE_REASONING_MODULE_METADATA } from "./metadata";
import { ROOT_CAUSE_REASONING_REGISTRY } from "./registry";
import {
  buildExpectedBusinessBenefit,
  buildRecommendedActions,
} from "./recommendation";
import type {
  ReasoningAiMetadata,
  ReasoningChainResult,
  ReasoningDigitalTwinMetadata,
  ReasoningHistorianMetadata,
  ReasoningPlannerMetadata,
  RootCauseReasoningInput,
  RootCauseReasoningResult,
} from "./types";
import {
  aggregateVerificationPlans,
  buildVerificationPlan,
  buildVerificationTrace,
  estimateTotalDuration,
} from "./verification";
import { buildReasoningBusinessImpact } from "./recommendation";

function buildReasoningChain(
  context: import("./types").NormalizedReasoningContext,
  rule: import("./types").RootCauseReasoningRule,
  activationReason: string,
  historicalConsistency: number
): ReasoningChainResult {
  const hypotheses = generateHypotheses(context, rule, historicalConsistency);
  const topHypothesis = getMostProbableHypothesis(hypotheses);
  const { supporting, contradicting } = aggregateEvidence(hypotheses);
  const verificationSteps = buildVerificationPlan(rule, topHypothesis);
  const businessImpact = buildReasoningBusinessImpact(
    rule,
    context,
    topHypothesis
  );

  const reasoningTrace = [
    `Problem activated: ${rule.title}`,
    activationReason,
    ...hypotheses.slice(0, 3).map(
      (h) =>
        `Hypothesis #${h.rank}: ${h.causeLabel} — ${h.confidence}% (${h.confidenceLevel})`
    ),
    topHypothesis
      ? `Most probable: ${topHypothesis.causeLabel}`
      : "No dominant hypothesis identified.",
  ];

  const degradedRec = context.degradedCapabilities.find((c) =>
    rule.relatedCapabilities.includes(c.capabilityId)
  );

  return {
    ruleId: rule.id,
    observedProblem: rule.title,
    possibleCauses: rule.possibleCauses,
    supportingEvidence: supporting,
    contradictingEvidence: contradicting,
    hypotheses,
    mostProbableCause: topHypothesis?.causeLabel ?? "Under investigation",
    confidence: topHypothesis?.confidence ?? 0,
    confidenceLevel: topHypothesis?.confidenceLevel ?? "unknown",
    verificationSteps,
    engineeringRecommendation:
      degradedRec?.recommendation ??
      `Verify and remediate ${topHypothesis?.causeLabel ?? rule.title}.`,
    expectedBusinessBenefit: buildExpectedBusinessBenefit(businessImpact),
    businessImpact,
    relatedKpis: rule.relatedKpis,
    relatedCapabilities: rule.relatedCapabilities,
    relatedDisciplines: rule.supportingDisciplines,
    reasoningTrace,
  };
}

export function runRootCauseReasoning(
  input: RootCauseReasoningInput
): RootCauseReasoningResult {
  const timestamp = input.timestamp ?? new Date().toISOString();
  const historicalConsistency = input.historicalConsistency ?? 50;

  const context = normalizeReasoningInput(input);
  const activations = evaluateAllActivations(
    context,
    ROOT_CAUSE_REASONING_REGISTRY
  );
  const activatedRules = ROOT_CAUSE_REASONING_REGISTRY.filter((rule) => {
    const activation = activations.find((a) => a.ruleId === rule.id);
    return activation?.activated;
  });

  const reasoningChains = activatedRules.map((rule) => {
    const activation = activations.find((a) => a.ruleId === rule.id)!;
    return buildReasoningChain(
      context,
      rule,
      activation.activationReason,
      historicalConsistency
    );
  });

  const sortedChains = [...reasoningChains].sort(
    (a, b) => b.confidence - a.confidence
  );

  const allSupporting = sortedChains.flatMap((c) => c.supportingEvidence);
  const allContradicting = sortedChains.flatMap((c) => c.contradictingEvidence);
  const verificationPlan = aggregateVerificationPlans(
    sortedChains.map((c) => c.verificationSteps)
  );
  const recommendedActions = buildRecommendedActions(sortedChains, context);

  const topChain = sortedChains[0];
  const overallRootCause = topChain
    ? `${topChain.observedProblem} → ${topChain.mostProbableCause}`
    : "No active root cause reasoning chains.";

  const alternativeCauses = sortedChains
    .flatMap((c) =>
      c.hypotheses.slice(1, 4).map((h) => `${c.observedProblem}: ${h.causeLabel}`)
    )
    .slice(0, 8);

  const confidenceBreakdown = buildOverallConfidenceBreakdown(
    context,
    allSupporting.length,
    allContradicting.length,
    reasoningChains.length,
    historicalConsistency
  );

  const aggregatedBusinessImpact = context.aggregatedBusinessImpact;

  const reasoningTrace = [
    `${ROOT_CAUSE_REASONING_MODULE_METADATA.title} v${ROOT_CAUSE_REASONING_MODULE_METADATA.version}`,
    `Activated ${reasoningChains.length} of ${ROOT_CAUSE_REASONING_REGISTRY.length} reasoning chains.`,
    ...sortedChains.flatMap((c) => c.reasoningTrace),
  ];

  const hypothesisTrace = sortedChains.flatMap((c) =>
    c.hypotheses.map(
      (h) => `${c.ruleId}/${h.causeLabel}: ${h.confidence}% rank=${h.rank}`
    )
  );

  const verificationTrace = buildVerificationTrace(verificationPlan);

  const aiMetadata: ReasoningAiMetadata = {
    assumptions: [
      "Root cause reasoning consumes discipline and correlation outputs only.",
      "No engineering formulas recalculated.",
      "Hypothesis ranking is registry-driven and deterministic.",
      "Future AI models must consume this module instead of raw variables.",
    ],
    formulaTrace: [
      "No formulas evaluated — reasoning from discipline intelligence results.",
    ],
    ruleTrace: activations.map(
      (a) => `${a.ruleId}: ${a.activated ? "ACTIVE" : "inactive"} — ${a.activationReason}`
    ),
    reasoningTrace,
    hypothesisTrace,
    verificationTrace,
    confidenceBreakdown,
  };

  const historianMetadata: ReasoningHistorianMetadata = {
    timestamp,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    activeProblemCount: reasoningChains.length,
    topHypothesisId: topChain?.hypotheses[0]?.id ?? null,
  };

  const digitalTwinMetadata: ReasoningDigitalTwinMetadata = {
    assetContext: context.boilerName,
    correlatedCapabilities: [
      ...new Set(sortedChains.flatMap((c) => c.relatedCapabilities)),
    ],
    topologyDisciplines: [
      ...new Set(sortedChains.flatMap((c) => c.relatedDisciplines)),
    ],
  };

  const plannerMetadata: ReasoningPlannerMetadata = {
    plannerReady: verificationPlan.length > 0,
    workOrderCandidates: verificationPlan
      .slice(0, 5)
      .map((v) => `${v.inspectionPoint}: ${v.measurementRequired}`),
    estimatedTotalDuration: estimateTotalDuration(verificationPlan),
    maintenanceWindow:
      topChain && topChain.confidence >= 75 ? "Next scheduled outage" : null,
  };

  const engineeringNotes = sortedChains.map(
    (c) =>
      `${c.observedProblem}: ${c.mostProbableCause} (${c.confidenceLevel} confidence). ${c.engineeringRecommendation}`
  );

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    timestamp,
    context,
    reasoningChains: sortedChains,
    overallRootCause,
    alternativeCauses,
    supportingEvidence: allSupporting,
    contradictingEvidence: allContradicting,
    verificationPlan,
    recommendedActions,
    businessImpact: aggregatedBusinessImpact,
    confidence: confidenceBreakdown.overallScore,
    confidenceLevel: confidenceBreakdown.level,
    confidenceBreakdown,
    engineeringNotes,
    relatedKpis: [...new Set(sortedChains.flatMap((c) => c.relatedKpis))],
    relatedCapabilities: [
      ...new Set(sortedChains.flatMap((c) => c.relatedCapabilities)),
    ],
    relatedDisciplines: [
      ...new Set(sortedChains.flatMap((c) => c.relatedDisciplines)),
    ],
    reasoningTrace,
    aiMetadata,
    historianMetadata,
    digitalTwinMetadata,
    plannerMetadata,
  };
}

export { ROOT_CAUSE_REASONING_MODULE_METADATA };
