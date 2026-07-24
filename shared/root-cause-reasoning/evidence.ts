/**
 * Evidence builder for root cause reasoning.
 * Attaches supporting and contradicting evidence from discipline outputs.
 */

import type {
  EvidenceAttachment,
  NormalizedReasoningContext,
  RootCauseReasoningRule,
} from "./types";

type EvidenceTargets = {
  capabilities: string[];
  signals: string[];
  kpis?: string[];
};

function capDegraded(
  context: NormalizedReasoningContext,
  capabilityId: string
): boolean {
  return context.degradedCapabilities.some(
    (c) => c.capabilityId === capabilityId
  );
}

function capHealthy(
  context: NormalizedReasoningContext,
  capabilityId: string
): boolean {
  return context.healthyCapabilities.includes(capabilityId);
}

function hasSignal(context: NormalizedReasoningContext, code: string): boolean {
  return context.signalCodes.some(
    (s) => s === code || s.includes(code)
  );
}

export function buildSupportingEvidence(
  context: NormalizedReasoningContext,
  rule: RootCauseReasoningRule,
  targets: EvidenceTargets
): EvidenceAttachment[] {
  const evidence: EvidenceAttachment[] = [];

  for (const capId of targets.capabilities) {
    const degraded = context.degradedCapabilities.find(
      (c) => c.capabilityId === capId
    );
    if (degraded) {
      evidence.push({
        type: "capability",
        id: capId,
        label: degraded.title,
        value: degraded.observation,
        supports: true,
      });
    }
  }

  for (const signal of targets.signals) {
    if (hasSignal(context, signal)) {
      evidence.push({
        type: "signal",
        id: signal,
        label: `Signal: ${signal}`,
        value: "Active engineering signal supports hypothesis.",
        supports: true,
      });
    }
  }

  for (const kpi of targets.kpis ?? rule.relatedKpis) {
    if (rule.relatedKpis.includes(kpi)) {
      evidence.push({
        type: "kpi",
        id: kpi,
        label: `KPI: ${kpi}`,
        value: "Related KPI flagged in discipline intelligence.",
        supports: true,
      });
    }
  }

  for (const finding of context.correlationFindings) {
    const matchesRule = rule.relatedCapabilities.some((c) =>
      finding.supportingCapabilities.includes(c)
    );
    if (matchesRule) {
      evidence.push({
        type: "correlation",
        id: finding.ruleId,
        label: finding.title,
        value: finding.finding,
        supports: true,
      });
    }
  }

  for (const discId of rule.supportingDisciplines) {
    const score = context.disciplineScores[discId];
    if (score < 75) {
      evidence.push({
        type: "discipline",
        id: discId,
        label: `${discId} discipline`,
        value: `Score ${score} — degraded discipline supports problem context.`,
        supports: true,
      });
    }
  }

  if (context.historicalTrend) {
    evidence.push({
      type: "trend",
      id: "historical-trend",
      label: "Historical Trend",
      value: context.historicalTrend,
      supports: true,
    });
  }

  if (context.forecastDirection) {
    evidence.push({
      type: "forecast",
      id: "forecast-direction",
      label: "Forecast Direction",
      value: context.forecastDirection,
      supports: true,
    });
  }

  const degradedInRule = context.degradedCapabilities.filter((c) =>
    rule.relatedCapabilities.includes(c.capabilityId)
  );
  for (const cap of degradedInRule) {
    if (!evidence.some((e) => e.id === cap.capabilityId)) {
      evidence.push({
        type: "interpretation",
        id: cap.capabilityId,
        label: cap.title,
        value: cap.recommendation,
        supports: true,
      });
    }
  }

  return evidence;
}

export function buildContradictingEvidence(
  context: NormalizedReasoningContext,
  targets: EvidenceTargets
): EvidenceAttachment[] {
  const evidence: EvidenceAttachment[] = [];

  for (const capId of targets.capabilities) {
    if (capHealthy(context, capId)) {
      evidence.push({
        type: "capability",
        id: capId,
        label: `Capability: ${capId}`,
        value: "Capability healthy — contradicts this cause hypothesis.",
        supports: false,
      });
    }
  }

  for (const discId of ["combustion", "feedwater", "steam", "water-treatment"] as const) {
    const score = context.disciplineScores[discId];
    const targetsDiscipline = targets.capabilities.some((c) =>
      context.degradedCapabilities.find(
        (d) => d.capabilityId === c && d.disciplineId === discId
      )
    );
    if (!targetsDiscipline && score >= 85) {
      evidence.push({
        type: "discipline",
        id: discId,
        label: `${discId} healthy`,
        value: `Discipline score ${score} — no degradation in related area.`,
        supports: false,
      });
    }
  }

  if (
    context.forecastDirection?.includes("improving") ||
    context.forecastDirection?.includes("stable")
  ) {
    evidence.push({
      type: "forecast",
      id: "forecast-stable",
      label: "Forecast Stable/Improving",
      value: context.forecastDirection,
      supports: false,
    });
  }

  return evidence;
}

export function aggregateEvidence(
  hypotheses: Array<{
    supportingEvidence: EvidenceAttachment[];
    contradictingEvidence: EvidenceAttachment[];
  }>
): {
  supporting: EvidenceAttachment[];
  contradicting: EvidenceAttachment[];
} {
  const supportingMap = new Map<string, EvidenceAttachment>();
  const contradictingMap = new Map<string, EvidenceAttachment>();

  for (const h of hypotheses) {
    for (const e of h.supportingEvidence) {
      supportingMap.set(`${e.type}-${e.id}`, e);
    }
    for (const e of h.contradictingEvidence) {
      contradictingMap.set(`${e.type}-${e.id}`, e);
    }
  }

  return {
    supporting: [...supportingMap.values()],
    contradicting: [...contradictingMap.values()],
  };
}

export function findEvidenceForRule(
  context: NormalizedReasoningContext,
  rule: RootCauseReasoningRule
): EvidenceAttachment[] {
  return buildSupportingEvidence(context, rule, {
    capabilities: rule.relatedCapabilities,
    signals: rule.relatedSignals,
    kpis: rule.relatedKpis,
  });
}
