/**
 * Water Treatment Intelligence — discipline orchestrator.
 */

import { requestEngineeringContextByEquipmentId } from "@/shared/plant-model";

import { runAllWaterTreatmentCapabilities } from "./capability-runner";
import { buildWaterTreatmentBusinessImpact } from "./business-impact";
import {
  aggregateWaterTreatmentConfidence,
  buildWaterTreatmentConfidenceBreakdown,
} from "./confidence";
import { evaluateWaterTreatmentCorrelations } from "./correlation";
import { buildWaterTreatmentEvidencePackage } from "./evidence";
import { buildWaterTreatmentExecutiveSummary } from "./executive-summary";
import { WATER_TREATMENT_DISCIPLINE_METADATA } from "./metadata";
import { normalizeWaterTreatmentCapabilities } from "./normalizer";
import { buildWaterTreatmentRecommendationSummary } from "./recommendation";
import {
  buildWaterTreatmentAiMetadata,
  buildWaterTreatmentDigitalTwinMetadata,
  buildWaterTreatmentHistorianMetadata,
  resolveWaterTreatmentScope,
} from "./readiness";
import {
  calculateWaterTreatmentDisciplineScore,
  deriveWaterTreatmentDisciplineStatus,
  deriveWaterTreatmentGrade,
} from "./scoring";
import { publishWaterTreatmentSignals } from "./signals";
import type {
  WaterTreatmentIntelligenceInput,
  WaterTreatmentIntelligenceResult,
} from "./types";

export function runWaterTreatmentIntelligence(
  input: WaterTreatmentIntelligenceInput = {}
): WaterTreatmentIntelligenceResult {
  const scope = resolveWaterTreatmentScope(input);
  const timestamp = input.timestamp ?? new Date().toISOString();

  const raw = runAllWaterTreatmentCapabilities();
  const capabilityResults = normalizeWaterTreatmentCapabilities(raw);
  const overallScore = calculateWaterTreatmentDisciplineScore(capabilityResults);
  const overallStatus = deriveWaterTreatmentDisciplineStatus(overallScore);
  const overallGrade = deriveWaterTreatmentGrade(overallScore);
  const correlationTags = evaluateWaterTreatmentCorrelations(capabilityResults, {
    feedwaterHealthy: input.externalFeedwaterHealthy,
    condensateReturnLow: input.externalCondensateReturnLow,
    makeupHigh: input.externalMakeupHigh,
  });

  const engineeringSummary = buildWaterTreatmentExecutiveSummary(
    overallStatus,
    overallScore,
    overallGrade,
    capabilityResults,
    correlationTags,
    ""
  );

  const businessImpactDetail = buildWaterTreatmentBusinessImpact(
    overallStatus,
    capabilityResults,
    engineeringSummary
  );

  engineeringSummary.businessImpact = businessImpactDetail.estimate.summary;

  const engineeringContext =
    input.includeEngineeringContext !== false
      ? requestEngineeringContextByEquipmentId(scope.equipmentId)
      : null;

  const confidenceBreakdown = buildWaterTreatmentConfidenceBreakdown(
    capabilityResults,
    raw,
    correlationTags,
    {
      engineeringContextAvailable: engineeringContext !== null,
      historicalAvailable: input.historicalAvailable ?? false,
    }
  );
  const confidence = aggregateWaterTreatmentConfidence(confidenceBreakdown);
  const recommendationSummary = buildWaterTreatmentRecommendationSummary(
    engineeringSummary,
    capabilityResults
  );

  const relatedAssets = engineeringContext
    ? [
        engineeringContext.currentAsset.name,
        ...engineeringContext.upstreamAssets.map((a) => a.name),
        ...engineeringContext.downstreamAssets.map((a) => a.name),
      ]
    : [scope.equipmentId];

  const engineeringSignals = publishWaterTreatmentSignals(
    scope.equipmentId,
    timestamp,
    overallScore,
    overallStatus,
    capabilityResults,
    correlationTags
  );

  const relatedSignals = engineeringSignals.map((s) => s.signalCode);

  const evidenceSummary = buildWaterTreatmentEvidencePackage(
    scope.equipmentId,
    capabilityResults,
    engineeringSummary,
    correlationTags,
    confidence,
    confidenceBreakdown.level,
    relatedAssets,
    relatedSignals,
    engineeringContext,
    businessImpactDetail.estimate.summary
  );

  return {
    disciplineId: "water-treatment",
    ...scope,
    timestamp,
    overallScore,
    overallGrade,
    overallStatus,
    capabilityResults,
    engineeringSignals,
    engineeringSummary,
    evidenceSummary,
    recommendationSummary,
    businessImpactSummary: businessImpactDetail.estimate,
    businessImpactDetail,
    confidence,
    confidenceLevel: confidenceBreakdown.level,
    confidenceBreakdown,
    engineeringContext,
    relatedAssets,
    relatedSignals,
    correlationTags,
    aiMetadata: buildWaterTreatmentAiMetadata(
      capabilityResults,
      raw,
      confidenceBreakdown,
      relatedSignals,
      relatedAssets
    ),
    historianMetadata: buildWaterTreatmentHistorianMetadata(
      input,
      scope,
      timestamp
    ),
    digitalTwinMetadata: buildWaterTreatmentDigitalTwinMetadata(engineeringContext),
  };
}

export { WATER_TREATMENT_DISCIPLINE_METADATA } from "./metadata";
export {
  WATER_TREATMENT_CAPABILITY_WEIGHTS,
  WATER_TREATMENT_SIGNAL_DEFINITIONS,
} from "./registry";
export { mapWaterTreatmentToHealthDiscipline } from "./map-to-health";
export {
  mapWaterTreatmentToDashboardSummary,
  mapWaterTreatmentToRecommendation,
} from "./map-to-dashboard";
export {
  mapWaterTreatmentToWorkspaceBreakdown,
  mapWaterTreatmentToWorkspace,
} from "./map-to-workspace";
export { mapWaterTreatmentToDrawerEvidence } from "./map-to-drawer";
export { runAllWaterTreatmentCapabilities } from "./capability-runner";
export type {
  WaterTreatmentIntelligenceInput,
  WaterTreatmentIntelligenceResult,
} from "./types";
