/**
 * Evidence chain builder for explainability.
 */

import type { EngineeringExplanationInput, EvidenceChainItem } from "./types";

export function buildEvidenceChain(
  input: EngineeringExplanationInput
): {
  supporting: EvidenceChainItem[];
  contradicting: EvidenceChainItem[];
} {
  const { rootCauseReasoning: rcr, crossDisciplineCorrelation: cdc, boilerHealth: bh } =
    input;

  const supporting: EvidenceChainItem[] = [];
  const contradicting: EvidenceChainItem[] = [];
  let order = 0;

  for (const e of rcr.supportingEvidence) {
    order += 1;
    supporting.push({
      id: e.id,
      type: e.type,
      label: e.label,
      value: e.value,
      supports: true,
      source: "reasoning",
      chainOrder: order,
    });
  }

  for (const e of rcr.contradictingEvidence) {
    order += 1;
    contradicting.push({
      id: e.id,
      type: e.type,
      label: e.label,
      value: e.value,
      supports: false,
      source: "reasoning",
      chainOrder: order,
    });
  }

  for (const finding of cdc.findings) {
    order += 1;
    supporting.push({
      id: finding.ruleId,
      type: "correlation",
      label: finding.title,
      value: finding.finding,
      supports: true,
      source: "correlation",
      chainOrder: order,
    });
  }

  for (const disc of bh.disciplineScores) {
    if (disc.score < 75) {
      order += 1;
      supporting.push({
        id: `disc-${disc.disciplineId}`,
        type: "discipline",
        label: `${disc.title ?? disc.disciplineId} discipline`,
        value: `Score ${disc.score} — status ${disc.status}`,
        supports: true,
        source: "health",
        chainOrder: order,
      });
    } else if (disc.score >= 85) {
      order += 1;
      contradicting.push({
        id: `disc-healthy-${disc.disciplineId}`,
        type: "discipline",
        label: `${disc.title ?? disc.disciplineId} healthy`,
        value: `Score ${disc.score} — no degradation in this discipline.`,
        supports: false,
        source: "health",
        chainOrder: order,
      });
    }
  }

  const signals = input.signals ?? bh.signals;
  for (const signal of signals) {
    order += 1;
    const item: EvidenceChainItem = {
      id: signal.signalCode,
      type: "signal",
      label: signal.title,
      value: signal.description,
      supports: signal.severity !== "normal",
      source: "signal",
      chainOrder: order,
    };
    if (item.supports) {
      supporting.push(item);
    } else {
      contradicting.push(item);
    }
  }

  for (const rec of input.recommendations ?? rcr.recommendedActions) {
    order += 1;
    supporting.push({
      id: rec.id,
      type: "recommendation",
      label: rec.title,
      value: rec.reason,
      supports: true,
      source: "recommendation",
      chainOrder: order,
    });
  }

  return { supporting, contradicting };
}

export function findEvidence(
  supporting: EvidenceChainItem[],
  contradicting: EvidenceChainItem[],
  type?: string
): EvidenceChainItem[] {
  const all = [...supporting, ...contradicting];
  if (!type) return all;
  return all.filter((e) => e.type === type);
}
