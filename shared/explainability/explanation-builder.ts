/**
 * Engineering explanation builder — main orchestrator.
 */

import { buildAlternativeCauses, buildRejectedReasons } from "./alternative-causes";
import { buildAssumptionTrace } from "./assumption-trace";
import { buildConfidenceBreakdown } from "./confidence-breakdown";
import { buildEvidenceChain } from "./evidence-chain";
import { normalizeExplainabilityInput } from "./mapping";
import { EXPLAINABILITY_MODULE_METADATA } from "./metadata";
import { EXPLAINABILITY_REGISTRY, getExplanationEntryById } from "./registry";
import {
  buildDisciplineTrace,
  buildMatchedRules,
  buildRuleTrace,
  buildSignalTrace,
} from "./rule-trace";
import type {
  EngineeringExplanation,
  EngineeringExplanationInput,
  ExplainabilityAiMetadata,
  ExplainabilityDigitalTwinMetadata,
  ExplainabilityHistorianMetadata,
  ExplainabilityPlannerMetadata,
} from "./types";

function applyTemplate(
  template: string,
  vars: Record<string, string | number>
): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, "g"), String(value));
  }
  return result;
}

function buildEngineeringNarrative(
  input: EngineeringExplanationInput,
  context: ReturnType<typeof normalizeExplainabilityInput>,
  confidenceBreakdown: ReturnType<typeof buildConfidenceBreakdown>,
  primaryCause: string
): string[] {
  const narrative: string[] = [];
  const rcr = input.rootCauseReasoning;
  const cdc = input.crossDisciplineCorrelation;
  const bh = input.boilerHealth;

  const rootCauseEntry = getExplanationEntryById("root-cause-selection");
  if (rootCauseEntry) {
    narrative.push(
      applyTemplate(rootCauseEntry.narrativeTemplate, {
        primaryCause,
        primaryProblem: context.primaryProblem,
        evidenceCount: rcr.supportingEvidence.length,
        disciplineCount: rcr.relatedDisciplines.length,
        confidence: confidenceBreakdown.overallScore,
      })
    );
  }

  const correlationEntry = getExplanationEntryById("correlation-support");
  if (correlationEntry && cdc.findings.length > 0) {
    narrative.push(
      applyTemplate(correlationEntry.narrativeTemplate, {
        matchedRuleCount: cdc.findings.length,
        disciplines: cdc.findings
          .flatMap((f) => f.supportingDisciplines)
          .filter((d, i, a) => a.indexOf(d) === i)
          .join(", "),
        rootCause: primaryCause,
        topRuleId: cdc.findings[0]?.ruleId ?? "none",
      })
    );
  }

  const healthEntry = getExplanationEntryById("health-degradation-context");
  if (healthEntry) {
    narrative.push(
      applyTemplate(healthEntry.narrativeTemplate, {
        healthScore: bh.overallHealthScore,
        healthStatus: bh.healthStatus,
        degradationFocus: bh.executiveSummary.primaryDegradation,
        primaryDegradation: bh.executiveSummary.primaryDegradation,
      })
    );
  }

  const recEntry = getExplanationEntryById("recommendation-rationale");
  const topRec =
    (input.recommendations ?? rcr.recommendedActions)[0]?.title ??
    rcr.reasoningChains[0]?.engineeringRecommendation ??
    "Continue monitoring.";
  if (recEntry) {
    narrative.push(
      applyTemplate(recEntry.narrativeTemplate, {
        recommendedAction: topRec,
        primaryCause,
        businessImpactSummary: context.businessImpactSummary.slice(0, 120),
      })
    );
  }

  const confEntry = getExplanationEntryById("confidence-assessment");
  if (confEntry) {
    narrative.push(
      applyTemplate(confEntry.narrativeTemplate, {
        confidenceLevel: confidenceBreakdown.level,
        overallScore: confidenceBreakdown.overallScore,
        evidence: confidenceBreakdown.evidence,
        ruleConsistency: confidenceBreakdown.ruleConsistency,
        correlation: confidenceBreakdown.correlation,
        disciplineAgreement: confidenceBreakdown.disciplineAgreement,
      })
    );
  }

  return narrative;
}

function buildSummary(
  context: ReturnType<typeof normalizeExplainabilityInput>,
  primaryCause: string,
  confidenceLevel: string
): string {
  return [
    `Engineering conclusion: ${context.primaryProblem} is most likely caused by ${primaryCause}.`,
    `Confidence: ${confidenceLevel}.`,
    `Supported by ${context.reasoningChainCount} reasoning chains and ${context.correlationRuleCount} correlation rules.`,
    `Boiler health: ${context.healthScore} (${context.healthStatus}).`,
  ].join(" ");
}

export function buildEngineeringExplanation(
  input: EngineeringExplanationInput
): EngineeringExplanation {
  const historicalAvailability = input.historicalAvailability ?? 50;
  const context = normalizeExplainabilityInput(input);

  const { supporting, contradicting } = buildEvidenceChain(input);
  const matchedRules = buildMatchedRules(input);
  const confidenceBreakdown = buildConfidenceBreakdown(
    input,
    context,
    supporting.length,
    contradicting.length,
    historicalAvailability
  );

  const assumptions = buildAssumptionTrace(input);
  const alternativeCauses = buildAlternativeCauses(input);
  const rejectedReasons = buildRejectedReasons(alternativeCauses);
  const primary = alternativeCauses.find((a) => a.isPrimary);
  const primaryCause = primary?.causeLabel ?? context.primaryCause;

  const ruleTrace = buildRuleTrace(matchedRules, input);
  const disciplineTrace = buildDisciplineTrace(input);
  const signalTrace = buildSignalTrace(input);

  const recommendations = input.recommendations ?? input.rootCauseReasoning.recommendedActions;
  const recommendedAction =
    recommendations[0]?.title ??
    input.rootCauseReasoning.reasoningChains[0]?.engineeringRecommendation ??
    "Continue engineering monitoring per verification plan.";

  const engineeringNarrative = buildEngineeringNarrative(
    input,
    context,
    confidenceBreakdown,
    primaryCause
  );

  const narrativeTrace = engineeringNarrative.map(
    (n, i) => `Narrative[${i}]: ${n.slice(0, 100)}`
  );

  const aiMetadata: ExplainabilityAiMetadata = {
    assumptions,
    formulaTrace: [
      "No formulas evaluated — explainability consumes module outputs only.",
    ],
    ruleTrace,
    reasoningTrace: input.rootCauseReasoning.reasoningTrace,
    narrativeTrace,
    confidenceBreakdown,
    sourceModules: [
      "shared/root-cause-reasoning",
      "shared/cross-discipline-correlation",
      "features/engineering-health/boiler-health",
      "shared/recommendations",
      "shared/signals",
    ],
  };

  const historianMetadata: ExplainabilityHistorianMetadata = {
    timestamp: context.timestamp,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    selectedRootCause: context.selectedRootCause,
    matchedRuleCount: matchedRules.length,
    confidenceLevel: confidenceBreakdown.level,
  };

  const digitalTwinMetadata: ExplainabilityDigitalTwinMetadata = {
    assetContext: context.boilerName,
    correlatedCapabilities: [
      ...new Set(input.rootCauseReasoning.relatedCapabilities),
    ],
    topologyDisciplines: [
      ...new Set(input.rootCauseReasoning.relatedDisciplines),
    ],
    activeSignalCount: context.signalCodes.length,
  };

  const plannerMetadata: ExplainabilityPlannerMetadata = {
    plannerReady: input.rootCauseReasoning.verificationPlan.length > 0,
    verificationStepCount: input.rootCauseReasoning.verificationPlan.length,
    recommendedActionCount: recommendations.length,
  };

  return {
    title: `${EXPLAINABILITY_MODULE_METADATA.title}: ${context.primaryProblem}`,
    summary: buildSummary(context, primaryCause, confidenceBreakdown.level),
    selectedRootCause: context.selectedRootCause,
    confidence: confidenceBreakdown.overallScore,
    confidenceLevel: confidenceBreakdown.level,
    confidenceBreakdown,
    matchedRules,
    supportingEvidence: supporting,
    contradictingEvidence: contradicting,
    assumptions,
    alternativeCauses,
    rejectedReasons,
    ruleTrace,
    disciplineTrace,
    signalTrace,
    businessImpactSummary: context.businessImpactSummary,
    recommendedAction,
    verificationPlan: input.rootCauseReasoning.verificationPlan,
    relatedKPIs: input.rootCauseReasoning.relatedKpis,
    relatedCapabilities: input.rootCauseReasoning.relatedCapabilities,
    relatedDisciplines: input.rootCauseReasoning.relatedDisciplines,
    engineeringNarrative,
    historianMetadata,
    digitalTwinMetadata,
    plannerMetadata,
    aiMetadata,
  };
}

export { EXPLAINABILITY_MODULE_METADATA, EXPLAINABILITY_REGISTRY };
