/**
 * Water Treatment discipline evidence package.
 */

import type { EngineeringContext } from "@/shared/plant-model";

import { WATER_TREATMENT_DISCIPLINE_METADATA } from "./metadata";
import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentConfidenceLevel,
  WaterTreatmentCorrelationTag,
  WaterTreatmentEngineeringSummary,
  WaterTreatmentEvidenceSummary,
} from "./types";

const RELATED_KPIS = [
  "softener-health",
  "resin-health",
  "water-hardness",
  "feedwater-conductivity",
  "boiler-conductivity",
  "chemical-dosing-health",
  "blowdown-performance",
  "cycles-of-concentration",
  "water-treatment-health",
  "deaerator-water-quality",
];

export function buildWaterTreatmentEvidencePackage(
  equipmentId: string,
  capabilities: NormalizedWaterTreatmentCapability[],
  summary: WaterTreatmentEngineeringSummary,
  correlationTags: WaterTreatmentCorrelationTag[],
  confidence: number,
  confidenceLevel: WaterTreatmentConfidenceLevel,
  relatedAssets: string[],
  relatedSignals: string[],
  engineeringContext: EngineeringContext | null,
  businessImpact: string,
  historicalTrend?: string
): WaterTreatmentEvidenceSummary {
  const engineeringOverview = `${WATER_TREATMENT_DISCIPLINE_METADATA.title} evidence for ${equipmentId}. ${summary.overallWaterTreatmentCondition}`;
  const capabilitySummary = capabilities
    .map(
      (c) =>
        `${c.title}: ${c.metricValue} ${c.metricUnit} — ${c.statusLabel} (score ${c.performanceScore})`
    )
    .join("; ");
  const degradedRecs = capabilities
    .filter((c) => c.signal === "degraded")
    .map((c) => c.recommendation)
    .slice(0, 5);

  return {
    engineeringOverview,
    capabilitySummary,
    engineeringFindings: [
      ...summary.topFindings,
      ...correlationTags.map((t) => `${t.label}: ${t.reason}`),
    ],
    engineeringCorrelation: correlationTags.map(
      (t) => `${t.label} [${t.strength}]: ${t.reason}`
    ),
    engineeringInterpretation: summary.engineeringInterpretation,
    rootCauseChain: capabilities
      .filter((c) => c.signal === "degraded")
      .map((c) => ({
        capabilityId: c.capabilityId,
        observation: c.observation,
        engineeringMeaning: c.engineeringInterpretation,
        possibleRootCause: c.possibleRootCause,
        operationalImpact: c.operationalImpact,
        businessImpact: c.operationalImpact,
        recommendation: c.recommendation,
      })),
    businessImpact,
    recommendations:
      degradedRecs.length > 0
        ? degradedRecs
        : ["Continue routine water treatment monitoring."],
    confidence,
    confidenceLevel,
    engineeringReferences: [
      WATER_TREATMENT_DISCIPLINE_METADATA.engineeringReference,
      ...capabilities.map((c) => c.engineeringReference),
    ],
    relatedAssets,
    relatedSignals,
    relatedKpis: RELATED_KPIS,
    engineeringContext,
    historicalTrend,
  };
}
