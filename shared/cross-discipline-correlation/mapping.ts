/**
 * Normalize discipline intelligence results into cross-discipline context.
 * Consumes discipline outputs only — no formula recalculation.
 */

import type { CombustionIntelligenceResult } from "@/features/engineering-disciplines/combustion";
import type { FeedwaterIntelligenceResult } from "@/features/engineering-disciplines/feedwater";
import type { SteamIntelligenceResult } from "@/features/engineering-disciplines/steam";
import type { WaterTreatmentIntelligenceResult } from "@/features/engineering-disciplines/water-treatment";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";

import type {
  CrossDisciplineCorrelationInput,
  CrossDisciplineId,
  NormalizedCapabilitySnapshot,
  NormalizedCrossDisciplineContext,
  NormalizedDisciplineSnapshot,
} from "./types";

function isDegradedStatus(status: string): boolean {
  return (
    status === "warning" ||
    status === "critical" ||
    status === "attention"
  );
}

function isHealthyStatus(status: string): boolean {
  return status === "excellent" || status === "healthy" || status === "good";
}

function mapCombustionCapabilities(
  result: CombustionIntelligenceResult
): NormalizedCapabilitySnapshot[] {
  return result.capabilityResults.map((c) => ({
    capabilityId: c.capabilityId,
    title: c.title,
    disciplineId: "combustion" as CrossDisciplineId,
    signal: c.signal,
    status: c.status,
    performanceScore: c.performanceScore,
    observation: c.observation,
    recommendation: c.recommendation,
    engineeringInterpretation: c.engineeringInterpretation,
  }));
}

function mapFeedwaterCapabilities(
  result: FeedwaterIntelligenceResult
): NormalizedCapabilitySnapshot[] {
  return result.capabilityResults.map((c) => ({
    capabilityId: c.capabilityId,
    title: c.title,
    disciplineId: "feedwater" as CrossDisciplineId,
    signal: c.signal,
    status: c.status,
    performanceScore: c.performanceScore,
    observation: c.observation,
    recommendation: c.recommendation,
    engineeringInterpretation: c.engineeringInterpretation,
  }));
}

function mapSteamCapabilities(
  result: SteamIntelligenceResult
): NormalizedCapabilitySnapshot[] {
  return result.capabilityResults.map((c) => ({
    capabilityId: c.capabilityId,
    title: c.title,
    disciplineId: "steam" as CrossDisciplineId,
    signal: c.signal,
    status: c.status,
    performanceScore: c.performanceScore,
    observation: c.observation,
    recommendation: c.recommendation,
    engineeringInterpretation: c.engineeringInterpretation,
  }));
}

function mapWaterTreatmentCapabilities(
  result: WaterTreatmentIntelligenceResult
): NormalizedCapabilitySnapshot[] {
  return result.capabilityResults.map((c) => ({
    capabilityId: c.capabilityId,
    title: c.title,
    disciplineId: "water-treatment" as CrossDisciplineId,
    signal: c.signal,
    status: c.status,
    performanceScore: c.performanceScore,
    observation: c.observation,
    recommendation: c.recommendation,
    engineeringInterpretation: c.engineeringInterpretation,
  }));
}

function buildDisciplineSnapshot(
  disciplineId: CrossDisciplineId,
  title: string,
  overallScore: number,
  overallStatus: string,
  confidence: number,
  capabilities: NormalizedCapabilitySnapshot[],
  signalCodes: string[],
  evidenceOverview: string,
  topFindings: string[],
  correlationTagIds: string[],
  businessImpactSummary: string
): NormalizedDisciplineSnapshot {
  return {
    disciplineId,
    title,
    overallScore,
    overallStatus,
    confidence,
    isHealthy: isHealthyStatus(overallStatus),
    isDegraded: isDegradedStatus(overallStatus),
    capabilities,
    signalCodes,
    evidenceOverview,
    topFindings,
    correlationTagIds,
    businessImpactSummary,
  };
}

export function normalizeCrossDisciplineInput(
  input: CrossDisciplineCorrelationInput
): NormalizedCrossDisciplineContext {
  const combustionCaps = mapCombustionCapabilities(input.combustion);
  const feedwaterCaps = mapFeedwaterCapabilities(input.feedwater);
  const steamCaps = mapSteamCapabilities(input.steam);
  const waterTreatmentCaps = mapWaterTreatmentCapabilities(input.waterTreatment);

  const disciplines: NormalizedDisciplineSnapshot[] = [
    buildDisciplineSnapshot(
      "combustion",
      "Combustion Intelligence",
      input.combustion.overallScore,
      input.combustion.overallStatus,
      input.combustion.confidence,
      combustionCaps,
      input.combustion.signals.map((s) => s.signalCode),
      input.combustion.evidenceSummary.overview,
      input.combustion.engineeringSummary.topFindings,
      input.combustion.correlationTags.map((t) => t.id),
      input.combustion.businessImpactSummary.summary
    ),
    buildDisciplineSnapshot(
      "feedwater",
      "Feedwater Intelligence",
      input.feedwater.overallScore,
      input.feedwater.overallStatus,
      input.feedwater.confidence,
      feedwaterCaps,
      input.feedwater.engineeringSignals.map((s) => s.signalCode),
      input.feedwater.evidenceSummary.engineeringOverview,
      input.feedwater.engineeringSummary.topFindings,
      input.feedwater.correlationTags.map((t) => t.id),
      input.feedwater.businessImpactSummary.summary
    ),
    buildDisciplineSnapshot(
      "steam",
      "Steam Intelligence",
      input.steam.overallScore,
      input.steam.overallStatus,
      input.steam.confidence,
      steamCaps,
      input.steam.engineeringSignals.map((s) => s.signalCode),
      input.steam.evidenceSummary.engineeringOverview,
      input.steam.engineeringSummary.topFindings,
      input.steam.correlationTags.map((t) => t.id),
      input.steam.businessImpactSummary.summary
    ),
    buildDisciplineSnapshot(
      "water-treatment",
      "Water Treatment Intelligence",
      input.waterTreatment.overallScore,
      input.waterTreatment.overallStatus,
      input.waterTreatment.confidence,
      waterTreatmentCaps,
      input.waterTreatment.engineeringSignals.map((s) => s.signalCode),
      input.waterTreatment.evidenceSummary.engineeringOverview,
      input.waterTreatment.engineeringSummary.topFindings,
      input.waterTreatment.correlationTags.map((t) => t.id),
      input.waterTreatment.businessImpactSummary.summary
    ),
  ];

  const allCapabilities = [
    ...combustionCaps,
    ...feedwaterCaps,
    ...steamCaps,
    ...waterTreatmentCaps,
  ];

  const allSignalCodes = [
    ...input.combustion.signals.map((s) => s.signalCode),
    ...input.feedwater.engineeringSignals.map((s) => s.signalCode),
    ...input.steam.engineeringSignals.map((s) => s.signalCode),
    ...input.waterTreatment.engineeringSignals.map((s) => s.signalCode),
    ...input.boilerHealth.signals.map((s) => s.signalCode),
  ];

  return {
    equipmentId: input.equipmentId ?? input.boilerHealth.equipmentId,
    boilerName: input.boilerName ?? input.boilerHealth.boilerName,
    timestamp: input.timestamp ?? input.boilerHealth.timestamp,
    disciplines,
    allCapabilities,
    allSignalCodes: [...new Set(allSignalCodes)],
    boilerHealthScore: input.boilerHealth.overallHealthScore,
    boilerHealthStatus: input.boilerHealth.healthStatus,
    boilerHealthConfidence: input.boilerHealth.confidenceScore,
    executiveFindings: input.boilerHealth.topFindings,
    aggregatedBusinessImpact: input.boilerHealth.businessImpactSummary,
  };
}
