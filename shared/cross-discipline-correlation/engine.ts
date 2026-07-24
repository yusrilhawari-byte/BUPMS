/**
 * Cross Discipline Correlation Engine orchestrator.
 */

import {
  aggregateCorrelationBusinessImpact,
  buildCorrelationBusinessImpact,
} from "./business-impact";
import {
  buildOverallConfidenceBreakdown,
  calculateFindingConfidence,
} from "./confidence";
import {
  buildCorrelationFindings,
  publishCrossDisciplineSignals,
} from "./correlation";
import { normalizeCrossDisciplineInput } from "./mapping";
import { CROSS_DISCIPLINE_MODULE_METADATA } from "./metadata";
import { CROSS_DISCIPLINE_CORRELATION_REGISTRY } from "./registry";
import { evaluateAllCorrelationRules } from "./rule-runner";
import { buildExecutiveRecommendation } from "./recommendation";
import type {
  CrossDisciplineAiMetadata,
  CrossDisciplineCorrelationInput,
  CrossDisciplineCorrelationResult,
  CrossDisciplineDigitalTwinMetadata,
  CrossDisciplineHistorianMetadata,
} from "./types";

export function runCrossDisciplineCorrelation(
  input: CrossDisciplineCorrelationInput
): CrossDisciplineCorrelationResult {
  const timestamp = input.timestamp ?? new Date().toISOString();
  const historicalConsistency = input.historicalConsistency ?? 50;

  const context = normalizeCrossDisciplineInput(input);
  const allRuleResults = evaluateAllCorrelationRules(
    context,
    CROSS_DISCIPLINE_CORRELATION_REGISTRY
  );
  const matchedRules = allRuleResults.filter((r) => r.matched);

  const findings = buildCorrelationFindings(
    context,
    matchedRules,
    CROSS_DISCIPLINE_CORRELATION_REGISTRY,
    (rule, result) => buildCorrelationBusinessImpact(rule, result, context),
    (result, ctx) =>
      calculateFindingConfidence(result, ctx, historicalConsistency)
  );

  const aggregatedBusinessImpact = aggregateCorrelationBusinessImpact(
    findings.map((f) => f.businessImpact)
  );

  const confidenceBreakdown = buildOverallConfidenceBreakdown(
    context,
    allRuleResults,
    historicalConsistency
  );

  const executiveRecommendation = buildExecutiveRecommendation(
    findings,
    aggregatedBusinessImpact.summary
  );

  const publishedSignals = publishCrossDisciplineSignals(
    context,
    findings,
    timestamp
  );

  const ruleTrace = matchedRules.map(
    (r) => `Rule ${r.ruleId}: ${r.matchReason}`
  );
  const disciplineTrace = context.disciplines.map(
    (d) => `${d.disciplineId} score=${d.overallScore} status=${d.overallStatus}`
  );

  const aiMetadata: CrossDisciplineAiMetadata = {
    assumptions: [
      "Cross-discipline reasoning uses discipline outputs only — no formula recalculation.",
      "Rule evaluators are registry-driven deterministic functions.",
      "Business impact aggregates from shared/business placeholder projections.",
    ],
    formulaTrace: [
      "No formulas evaluated — consumes discipline intelligence results only.",
    ],
    ruleTrace,
    disciplineTrace,
    relatedRules: matchedRules.map((r) => r.ruleId),
    relatedSignals: publishedSignals.map((s) => s.signalCode),
    confidenceBreakdown,
  };

  const historianMetadata: CrossDisciplineHistorianMetadata = {
    timestamp,
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    plantId: input.plantId,
    snapshotId: input.snapshotId,
    disciplineCount: context.disciplines.length,
    matchedRuleCount: matchedRules.length,
  };

  const digitalTwinMetadata: CrossDisciplineDigitalTwinMetadata = {
    assetContext: context.boilerName,
    topologyDisciplines: context.disciplines.map((d) => d.disciplineId),
    correlatedCapabilities: [
      ...new Set(findings.flatMap((f) => f.supportingCapabilities)),
    ],
  };

  return {
    equipmentId: context.equipmentId,
    boilerName: context.boilerName,
    timestamp,
    context,
    matchedRules,
    findings,
    rootCauseCandidates: findings.filter((f) => f.strength === "strong"),
    executiveRecommendation,
    publishedSignals,
    overallConfidence: confidenceBreakdown.overallScore,
    overallConfidenceLevel: confidenceBreakdown.level,
    confidenceBreakdown,
    aggregatedBusinessImpact,
    aiMetadata,
    historianMetadata,
    digitalTwinMetadata,
    ruleTrace,
    disciplineTrace,
  };
}

export { CROSS_DISCIPLINE_MODULE_METADATA };
