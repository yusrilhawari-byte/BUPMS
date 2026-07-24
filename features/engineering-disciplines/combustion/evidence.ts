/**
 * Combustion discipline evidence package builder.
 */

import { COMBUSTION_DISCIPLINE_METADATA } from "./metadata";
import type {
  CombustionCorrelationTag,
  CombustionEngineeringSummary,
  CombustionEvidenceSummary,
  NormalizedCombustionCapability,
} from "./types";

export function buildCombustionEvidencePackage(
  equipmentId: string,
  capabilities: NormalizedCombustionCapability[],
  summary: CombustionEngineeringSummary,
  correlationTags: CombustionCorrelationTag[],
  confidence: number,
  relatedAssets: string[]
): CombustionEvidenceSummary {
  const capabilityLines = capabilities
    .map(
      (c) =>
        `${c.title}: ${c.metricValue} ${c.metricUnit} — ${c.statusLabel} (score ${c.performanceScore})`
    )
    .join("; ");

  const findings = [
    ...summary.topFindings,
    ...correlationTags.map((t) => `${t.label}: ${t.reason}`),
  ];

  return {
    overview: [
      `${COMBUSTION_DISCIPLINE_METADATA.title} evidence package for ${equipmentId}.`,
      summary.overallCondition,
    ].join(" "),
    capabilitySummary: capabilityLines,
    findings,
    interpretation: summary.engineeringInterpretation,
    references: [
      COMBUSTION_DISCIPLINE_METADATA.engineeringReference,
      ...capabilities.map((c) => c.engineeringReference),
    ],
    businessImpact: summary.mostProbableIssue,
    recommendations: capabilities
      .filter((c) => c.signal === "degraded")
      .map((c) => c.recommendation)
      .slice(0, 5),
    confidence,
    relatedAssets,
  };
}
