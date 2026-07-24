/**
 * Executive evidence package builder.
 */

import { BOILER_HEALTH_METADATA } from "./metadata";
import type {
  BoilerHealthResult,
  ExecutiveEvidencePackage,
  EvidenceLink,
  RiskAssessment,
} from "./types";

export function buildExecutiveEvidencePackage(
  result: Omit<BoilerHealthResult, "evidencePackage" | "evidenceLinks" | "signals">,
  risks: RiskAssessment[]
): ExecutiveEvidencePackage {
  const disciplineLines = result.disciplineScores
    .map((d) => `${d.title}: ${d.score}/100 (${d.status})`)
    .join("; ");

  const riskLines = risks
    .map((r) => `${r.category}: ${r.level} — ${r.summary}`)
    .join("; ");

  return {
    overview: [
      `${BOILER_HEALTH_METADATA.title} for ${result.boilerName}.`,
      `Overall health ${result.overallHealthScore}/100 — Grade ${result.healthGrade}.`,
      result.executiveSummary.currentCondition,
    ].join(" "),
    disciplineSummary: disciplineLines,
    riskSummary: riskLines,
    businessImpact: result.businessImpactSummary.summary,
    priorityActions: result.priorityActions.map(
      (a) => `[${a.category}] ${a.action}`
    ),
    references: [
      BOILER_HEALTH_METADATA.title,
      ...result.disciplineScores.map((d) => d.title),
    ],
    confidence: result.confidenceScore,
  };
}

export function buildEvidenceLinks(
  equipmentId: string,
  disciplineIds: string[]
): EvidenceLink[] {
  const links: EvidenceLink[] = [
    {
      id: `bhi-executive-${equipmentId}`,
      title: "Boiler Health Index — Executive Evidence",
      type: "executive",
    },
  ];

  for (const disciplineId of disciplineIds) {
    links.push({
      id: `bhi-discipline-${disciplineId}-${equipmentId}`,
      title: `${disciplineId} discipline evidence`,
      type: "discipline",
      disciplineId,
    });
  }

  return links;
}
