/**
 * Rule trace builder for explainability.
 */

import { getReasoningRuleById } from "../root-cause-reasoning/registry";
import { getCorrelationRuleById } from "../cross-discipline-correlation/registry";
import type {
  EngineeringExplanationInput,
  MatchedRuleExplanation,
} from "./types";

export function buildMatchedRules(
  input: EngineeringExplanationInput
): MatchedRuleExplanation[] {
  const rules: MatchedRuleExplanation[] = [];

  for (const chain of input.rootCauseReasoning.reasoningChains) {
    const registryEntry = getReasoningRuleById(chain.ruleId);
    rules.push({
      ruleId: chain.ruleId,
      registryTitle: registryEntry?.title ?? chain.observedProblem,
      source: "reasoning",
      matchedCondition: chain.reasoningTrace[1] ?? chain.reasoningTrace[0] ?? "Rule activated.",
      supportingSignals: registryEntry?.relatedSignals ?? [],
      supportingKpis: chain.relatedKpis,
      supportingCapabilities: chain.relatedCapabilities,
    });
  }

  for (const finding of input.crossDisciplineCorrelation.findings) {
    const registryEntry = getCorrelationRuleById(finding.ruleId);
    rules.push({
      ruleId: finding.ruleId,
      registryTitle: registryEntry?.title ?? finding.title,
      source: "correlation",
      matchedCondition: finding.finding,
      supportingSignals: finding.supportingSignals,
      supportingKpis: finding.supportingKpis,
      supportingCapabilities: finding.supportingCapabilities,
    });
  }

  return rules;
}

export function buildRuleTrace(
  matchedRules: MatchedRuleExplanation[],
  input: EngineeringExplanationInput
): string[] {
  const trace: string[] = [];

  for (const rule of matchedRules) {
    trace.push(
      `[${rule.source}] Rule ${rule.ruleId} (${rule.registryTitle}): ${rule.matchedCondition}`
    );
    if (rule.supportingSignals.length > 0) {
      trace.push(`  Signals: ${rule.supportingSignals.join(", ")}`);
    }
    if (rule.supportingKpis.length > 0) {
      trace.push(`  KPIs: ${rule.supportingKpis.join(", ")}`);
    }
    if (rule.supportingCapabilities.length > 0) {
      trace.push(
        `  Capabilities: ${rule.supportingCapabilities.join(", ")}`
      );
    }
  }

  trace.push(
    ...input.rootCauseReasoning.aiMetadata.ruleTrace,
    ...input.crossDisciplineCorrelation.ruleTrace
  );

  return [...new Set(trace)];
}

export function findRuleTrace(
  matchedRules: MatchedRuleExplanation[]
): MatchedRuleExplanation[] {
  return matchedRules;
}

export function buildDisciplineTrace(
  input: EngineeringExplanationInput
): string[] {
  const traces: string[] = [];

  for (const disc of input.boilerHealth.disciplineScores) {
    traces.push(
      `${disc.disciplineId}: score=${disc.score} status=${disc.status} confidence=${disc.confidence}% weight=${disc.weight}`
    );
  }

  traces.push(...input.crossDisciplineCorrelation.disciplineTrace);

  return traces;
}

export function buildSignalTrace(
  input: EngineeringExplanationInput
): string[] {
  const signals = input.signals ?? input.boilerHealth.signals;

  return [
    ...signals.map(
      (s) =>
        `${s.signalCode} [${s.severity}]: ${s.title} — ${s.description.slice(0, 80)}`
    ),
    ...input.crossDisciplineCorrelation.publishedSignals.map(
      (s) => `correlation/${s.signalCode}: ${s.title}`
    ),
  ];
}
