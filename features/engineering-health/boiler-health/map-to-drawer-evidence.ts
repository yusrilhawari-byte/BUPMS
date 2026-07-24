/**
 * Maps Boiler Health executive evidence to Evidence Drawer format.
 */

import type { ICorrelationEvidence } from "@/shared/evidence/correlation-evidence-types";

import type { BoilerHealthResult } from "./types";

export function mapBoilerHealthToDrawerEvidence(
  result: BoilerHealthResult,
  createdAt: string
): ICorrelationEvidence {
  const { evidencePackage, executiveSummary } = result;

  return {
    source: "engineering-correlation",
    id: `bhi-${result.equipmentId}`,
    title: "Boiler Health Index — Executive Evidence",
    equipmentName: result.boilerName,
    module: "boiler-health",
    createdAt,
    observation: evidencePackage.overview,
    capabilityFindings: evidencePackage.disciplineSummary,
    correlationAnalysis: executiveSummary.narrative,
    engineeringMeaning: [
      `Highest risk: ${result.highestRisk.category} (${result.highestRisk.level})`,
      result.highestRisk.summary,
      ...result.topFindings,
    ].join(" "),
    businessImpact: evidencePackage.businessImpact,
    recommendation: evidencePackage.priorityActions.join(" "),
    confidenceScore: result.confidenceScore,
    engineeringReferences: evidencePackage.references.join(" · "),
  };
}
