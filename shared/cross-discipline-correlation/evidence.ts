/**
 * Cross discipline correlation evidence aggregation.
 */

import type {
  CrossDisciplineCorrelationFinding,
  NormalizedCrossDisciplineContext,
} from "./types";

export type CrossDisciplineEvidencePackage = {
  overview: string;
  findings: CrossDisciplineCorrelationFinding[];
  disciplineEvidence: string[];
  capabilityEvidence: string[];
  signalEvidence: string[];
  kpiEvidence: string[];
  reasoningChain: string[];
  verificationSteps: string[];
  references: string[];
};

export function buildCrossDisciplineEvidencePackage(
  context: NormalizedCrossDisciplineContext,
  findings: CrossDisciplineCorrelationFinding[]
): CrossDisciplineEvidencePackage {
  return {
    overview: `Cross Discipline Correlation for ${context.boilerName} (${context.equipmentId}). ${findings.length} matched rule(s). Boiler Health: ${context.boilerHealthScore}/100.`,
    findings,
    disciplineEvidence: context.disciplines.map(
      (d) => `${d.title}: ${d.evidenceOverview}`
    ),
    capabilityEvidence: context.allCapabilities
      .filter((c) => c.signal === "degraded")
      .map((c) => `[${c.disciplineId}] ${c.observation}`),
    signalEvidence: context.allSignalCodes,
    kpiEvidence: [...new Set(findings.flatMap((f) => f.supportingKpis))],
    reasoningChain: findings.map((f) => f.reasoning),
    verificationSteps: findings.map((f) => f.recommendedVerification),
    references: [
      "Cross-Discipline Root Cause Analysis Standard",
      ...context.disciplines.map((d) => d.title),
    ],
  };
}

export function extractEvidenceForRule(
  context: NormalizedCrossDisciplineContext,
  ruleId: string,
  findings: CrossDisciplineCorrelationFinding[]
): CrossDisciplineCorrelationFinding | undefined {
  return findings.find((f) => f.ruleId === ruleId);
}
