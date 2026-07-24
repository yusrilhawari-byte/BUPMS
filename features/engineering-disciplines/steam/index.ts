/**
 * Steam Intelligence — discipline orchestrator.
 */

import { requestEngineeringContextByEquipmentId } from "@/shared/plant-model";

import { runAllSteamCapabilities } from "./capability-runner";
import { buildSteamBusinessImpact } from "./business-impact";
import { aggregateSteamConfidence, buildSteamConfidenceBreakdown } from "./confidence";
import { evaluateSteamCorrelations } from "./correlation";
import { buildSteamEvidencePackage } from "./evidence";
import { buildSteamExecutiveSummary } from "./executive-summary";
import { STEAM_DISCIPLINE_METADATA } from "./metadata";
import { normalizeSteamCapabilities } from "./normalizer";
import { buildSteamRecommendationSummary } from "./recommendation";
import {
  buildSteamAiMetadata,
  buildSteamDigitalTwinMetadata,
  buildSteamHistorianMetadata,
  resolveSteamScope,
} from "./readiness";
import {
  calculateSteamDisciplineScore,
  deriveSteamDisciplineStatus,
  deriveSteamGrade,
} from "./scoring";
import { publishSteamSignals } from "./signals";
import type { SteamIntelligenceInput, SteamIntelligenceResult } from "./types";

export function runSteamIntelligence(
  input: SteamIntelligenceInput = {}
): SteamIntelligenceResult {
  const scope = resolveSteamScope(input);
  const timestamp = input.timestamp ?? new Date().toISOString();

  const raw = runAllSteamCapabilities();
  const capabilityResults = normalizeSteamCapabilities(raw);
  const overallScore = calculateSteamDisciplineScore(capabilityResults);
  const overallStatus = deriveSteamDisciplineStatus(overallScore);
  const overallGrade = deriveSteamGrade(overallScore);
  const correlationTags = evaluateSteamCorrelations(capabilityResults, {
    combustionHealthy: input.externalCombustionHealthy,
    feedwaterHealthy: input.externalFeedwaterHealthy,
    specificGasHigh: input.externalSpecificGasHigh,
  });

  const businessImpactDetail = buildSteamBusinessImpact(
    overallStatus,
    capabilityResults,
    {
      overallSteamCondition: `Steam discipline score ${overallScore}/100 — Grade ${overallGrade} (${overallStatus}).`,
      mostProbableEngineeringIssue:
        correlationTags[0]?.reason ??
        capabilityResults.find((c) => c.signal === "degraded")?.engineeringInterpretation ??
        "Steam system operating within engineering targets.",
      highestOperationalRisk:
        capabilityResults.find((c) => c.signal === "degraded")?.operationalImpact ??
        "No elevated operational risk identified.",
      immediateAction:
        capabilityResults.find((c) => c.signal === "degraded")?.recommendation ??
        "Continue routine steam monitoring.",
      preventiveAction: "Maintain steam trap inspection and header pressure control.",
      maintenanceRecommendation: "",
      businessImpact: "",
      engineeringInterpretation: "",
      priorityLevel: "observation",
      topFindings: [],
      mostAffectedCapability: "",
    }
  );

  const engineeringSummary = buildSteamExecutiveSummary(
    overallStatus,
    overallScore,
    overallGrade,
    capabilityResults,
    correlationTags,
    businessImpactDetail.estimate.summary
  );

  const engineeringContext =
    input.includeEngineeringContext !== false
      ? requestEngineeringContextByEquipmentId(scope.equipmentId)
      : null;

  const confidenceBreakdown = buildSteamConfidenceBreakdown(
    capabilityResults,
    raw,
    correlationTags,
    {
      engineeringContextAvailable: engineeringContext !== null,
      historicalAvailable: input.historicalAvailable ?? false,
    }
  );
  const confidence = aggregateSteamConfidence(confidenceBreakdown);
  const recommendationSummary = buildSteamRecommendationSummary(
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

  const engineeringSignals = publishSteamSignals(
    scope.equipmentId,
    timestamp,
    overallScore,
    overallStatus,
    capabilityResults,
    correlationTags
  );

  const relatedSignals = engineeringSignals.map((s) => s.signalCode);

  const evidenceSummary = buildSteamEvidencePackage(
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
    disciplineId: "steam",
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
    aiMetadata: buildSteamAiMetadata(
      capabilityResults,
      raw,
      confidenceBreakdown,
      relatedSignals,
      relatedAssets
    ),
    historianMetadata: buildSteamHistorianMetadata(input, scope, timestamp),
    digitalTwinMetadata: buildSteamDigitalTwinMetadata(engineeringContext),
  };
}

export { STEAM_DISCIPLINE_METADATA } from "./metadata";
export { STEAM_CAPABILITY_WEIGHTS, STEAM_SIGNAL_DEFINITIONS } from "./registry";
export { mapSteamToHealthDiscipline } from "./map-to-health";
export { mapSteamToDashboardSummary, mapSteamToRecommendation } from "./map-to-dashboard";
export { mapSteamToWorkspaceBreakdown, mapSteamToWorkspace } from "./map-to-workspace";
export { mapSteamToDrawerEvidence } from "./map-to-drawer";
export { runAllSteamCapabilities } from "./capability-runner";
export type { SteamIntelligenceInput, SteamIntelligenceResult } from "./types";
