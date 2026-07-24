/**
 * Cross discipline correlation finding builder and signal publisher.
 */

import { buildEngineeringSignals } from "@/shared/signals";
import type { EngineeringSignal } from "@/shared/signals";
import type { SignalBuilderInput } from "@/shared/signals/signal-builder";

import { priorityFromRulePriority } from "./relationship";
import type {
  CrossDisciplineCorrelationFinding,
  CrossDisciplineCorrelationRule,
  NormalizedCrossDisciplineContext,
  RuleEvaluationResult,
} from "./types";

export function buildCorrelationFindings(
  context: NormalizedCrossDisciplineContext,
  matchedResults: RuleEvaluationResult[],
  rules: CrossDisciplineCorrelationRule[],
  buildImpact: (
    rule: CrossDisciplineCorrelationRule,
    result: RuleEvaluationResult
  ) => CrossDisciplineCorrelationFinding["businessImpact"],
  buildConfidence: (
    result: RuleEvaluationResult,
    context: NormalizedCrossDisciplineContext
  ) => { score: number; level: CrossDisciplineCorrelationFinding["confidenceLevel"] }
): CrossDisciplineCorrelationFinding[] {
  const findings: CrossDisciplineCorrelationFinding[] = [];

  for (const result of matchedResults) {
    if (!result.matched) continue;
    const rule = rules.find((r) => r.id === result.ruleId);
    if (!rule) continue;

    const { score, level } = buildConfidence(result, context);
    const evidenceList = collectEvidence(context, result);

    findings.push({
      id: `cross-correlation-${rule.id}`,
      ruleId: rule.id,
      title: rule.title,
      problem: rule.rootCauseLabel,
      finding: result.matchReason,
      rootCauseLabel: rule.rootCauseLabel,
      supportingDisciplines: result.supportingDisciplines,
      supportingCapabilities: result.supportingCapabilities,
      supportingKpis: result.supportingKpis,
      supportingSignals: result.supportingSignals,
      evidenceList,
      reasoning: [
        `Cross-discipline rule "${rule.title}" matched across ${result.supportingDisciplines.join(", ")}.`,
        rule.description,
        result.matchReason,
      ].join(" "),
      engineeringInterpretation: buildInterpretation(rule, result, context),
      recommendedVerification: buildVerification(rule),
      recommendedAction: buildAction(rule, context, result),
      businessImpact: buildImpact(rule, result),
      confidence: score,
      confidenceLevel: level,
      priority: priorityFromRulePriority(rule.priority),
      strength: rule.strength,
      publishedSignalCode: rule.publishedSignalCode,
      recommendationGroup: rule.recommendationGroup,
    });
  }

  return findings.sort((a, b) => a.priority.localeCompare(b.priority));
}

function collectEvidence(
  context: NormalizedCrossDisciplineContext,
  result: RuleEvaluationResult
): string[] {
  const evidence: string[] = [];
  for (const capId of result.supportingCapabilities) {
    const cap = context.allCapabilities.find((c) => c.capabilityId === capId);
    if (cap) evidence.push(cap.observation);
  }
  for (const discId of result.supportingDisciplines) {
    const disc = context.disciplines.find((d) => d.disciplineId === discId);
    if (disc) evidence.push(disc.evidenceOverview);
  }
  return [...new Set(evidence)].slice(0, 8);
}

function buildInterpretation(
  rule: CrossDisciplineCorrelationRule,
  result: RuleEvaluationResult,
  context: NormalizedCrossDisciplineContext
): string {
  const capDetails = result.supportingCapabilities
    .map((id) => {
      const cap = context.allCapabilities.find((c) => c.capabilityId === id);
      return cap ? `${cap.title}: ${cap.engineeringInterpretation}` : id;
    })
    .join("; ");
  return `Cross-discipline correlation [${rule.strength}]: ${rule.description} Supporting capabilities: ${capDetails}.`;
}

function buildVerification(rule: CrossDisciplineCorrelationRule): string {
  const verifications: Record<string, string> = {
    "heat-transfer-loss":
      "Verify outlet hardness analyzer, inspect economizer and tube surfaces for scale.",
    "fuel-waste":
      "Compare specific gas trend vs steam production rate over last 24 hours.",
    "steam-distribution-problem":
      "Inspect steam header valves, traps, and distribution line pressure drops.",
    "tube-scaling":
      "Schedule tube inspection and review water hardness trend.",
    "blowdown-optimization-required":
      "Verify blowdown valve position and conductivity control loop.",
    "poor-deaeration":
      "Inspect deaerator trays, steam supply, and dissolved oxygen analyzer.",
    "condensate-recovery-loss":
      "Survey condensate return system for leaks and flash losses.",
    "water-side-problem":
      "Review water treatment program and feedwater quality parameters.",
    "combustion-side-problem":
      "Review combustion tuning, excess air, and burner performance.",
    "combustion-optimization-required":
      "Review combustion setpoints and specific gas consumption benchmark.",
  };
  return (
    verifications[rule.id] ??
    `Verify supporting capabilities: ${rule.requiredCapabilities.join(", ")}.`
  );
}

function buildAction(
  rule: CrossDisciplineCorrelationRule,
  context: NormalizedCrossDisciplineContext,
  result: RuleEvaluationResult
): string {
  for (const capId of result.supportingCapabilities) {
    const cap = context.allCapabilities.find((c) => c.capabilityId === capId);
    if (cap?.signal === "degraded" && cap.recommendation) {
      return cap.recommendation;
    }
  }
  const actions: Record<string, string> = {
    "heat-transfer-loss": "Regenerate softener and inspect heat transfer surfaces.",
    "fuel-waste": "Investigate combustion tuning and steam-side restrictions.",
    "steam-distribution-problem": "Inspect steam distribution system and header control.",
    "tube-scaling": "Address water hardness and schedule descaling if confirmed.",
    "blowdown-optimization-required": "Adjust continuous blowdown to conductivity target.",
    "poor-deaeration": "Inspect deaerator and adjust oxygen scavenger program.",
    "condensate-recovery-loss": "Improve condensate recovery and reduce makeup dependency.",
    "water-side-problem": "Focus investigation on water treatment and feedwater quality.",
    "combustion-side-problem": "Focus investigation on combustion tuning and excess air.",
    "combustion-optimization-required": "Optimize burner setpoints and reduce specific gas consumption.",
  };
  return actions[rule.id] ?? `Address cross-discipline finding: ${rule.title}.`;
}

export function publishCrossDisciplineSignals(
  context: NormalizedCrossDisciplineContext,
  findings: CrossDisciplineCorrelationFinding[],
  timestamp: string
): EngineeringSignal[] {
  const inputs: SignalBuilderInput[] = [];

  const hasCritical = findings.some((f) => f.priority === "immediate");
  const hasWarning = findings.length > 0;

  if (hasCritical) {
    inputs.push({
      equipmentId: context.equipmentId,
      capabilityId: "cross-discipline",
      signalCode: "cross-critical",
      title: "Cross Discipline Critical",
      description: `${findings.length} cross-discipline correlation(s) detected with critical priority.`,
      severity: "critical",
      confidence: 85,
      status: "active",
      currentValue: context.boilerHealthScore,
      targetValue: 90,
      deviation: 90 - context.boilerHealthScore,
      unit: "score",
      timestamp,
      businessImpact: "Multi-discipline engineering degradation.",
      recommendedAction: findings[0]?.recommendedAction ?? "Review cross-discipline evidence.",
      correlationTags: ["cross-discipline", "root-cause"],
    });
  } else if (hasWarning) {
    inputs.push({
      equipmentId: context.equipmentId,
      capabilityId: "cross-discipline",
      signalCode: "cross-warning",
      title: "Cross Discipline Warning",
      description: `${findings.length} cross-discipline correlation(s) detected.`,
      severity: "high",
      confidence: 80,
      status: "active",
      currentValue: context.boilerHealthScore,
      targetValue: 90,
      deviation: 90 - context.boilerHealthScore,
      unit: "score",
      timestamp,
      businessImpact: "Cross-discipline engineering correlation active.",
      recommendedAction: findings[0]?.recommendedAction ?? "Review cross-discipline evidence.",
      correlationTags: ["cross-discipline"],
    });
  }

  for (const finding of findings) {
    inputs.push({
      equipmentId: context.equipmentId,
      capabilityId: "cross-discipline",
      signalCode: finding.publishedSignalCode,
      title: finding.title,
      description: finding.finding,
      severity: finding.strength === "strong" ? "high" : "medium",
      confidence: finding.confidence,
      status: "active",
      currentValue: context.boilerHealthScore,
      targetValue: 90,
      deviation: 90 - context.boilerHealthScore,
      unit: "score",
      timestamp,
      businessImpact: finding.businessImpact.summary,
      recommendedAction: finding.recommendedAction,
      correlationTags: [
        "cross-discipline",
        finding.recommendationGroup,
        ...finding.supportingDisciplines,
      ],
    });
  }

  if (findings.length > 0) {
    inputs.push({
      equipmentId: context.equipmentId,
      capabilityId: "cross-discipline",
      signalCode: "cross-root-cause",
      title: "Cross Discipline Root Cause",
      description: `Top root cause candidate: ${findings[0].rootCauseLabel}`,
      severity: "high",
      confidence: findings[0].confidence,
      status: "active",
      currentValue: findings.length,
      targetValue: 0,
      deviation: findings.length,
      unit: "count",
      timestamp,
      businessImpact: findings[0].businessImpact.summary,
      recommendedAction: findings[0].recommendedAction,
      correlationTags: ["cross-discipline", "root-cause"],
    });
  }

  return buildEngineeringSignals(inputs);
}
