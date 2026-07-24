/**
 * Feedwater Intelligence — discipline orchestrator.
 */

import { requestEngineeringContextByEquipmentId } from "@/shared/plant-model";

import { runAllFeedwaterCapabilities } from "./capability-runner";
import { buildFeedwaterBusinessImpact } from "./business-impact";
import {
  aggregateFeedwaterConfidence,
  buildFeedwaterConfidenceBreakdown,
} from "./confidence";
import { evaluateFeedwaterCorrelations } from "./correlation";
import { buildFeedwaterEvidencePackage } from "./evidence";
import { buildFeedwaterExecutiveSummary } from "./executive-summary";
import { FEEDWATER_DISCIPLINE_METADATA } from "./metadata";
import { normalizeFeedwaterCapabilities } from "./normalizer";
import { buildFeedwaterRecommendationSummary } from "./recommendation";
import {
  buildFeedwaterAiMetadata,
  buildFeedwaterDigitalTwinMetadata,
  buildFeedwaterHistorianMetadata,
  resolveFeedwaterScope,
} from "./readiness";
import {
  calculateFeedwaterDisciplineScore,
  deriveFeedwaterDisciplineStatus,
  deriveFeedwaterGrade,
} from "./scoring";
import { publishFeedwaterSignals } from "./signals";
import type { FeedwaterIntelligenceInput, FeedwaterIntelligenceResult } from "./types";

export function runFeedwaterIntelligence(
  input: FeedwaterIntelligenceInput = {}
): FeedwaterIntelligenceResult {
  const scope = resolveFeedwaterScope(input);
  const timestamp = input.timestamp ?? new Date().toISOString();

  const raw = runAllFeedwaterCapabilities();
  const capabilityResults = normalizeFeedwaterCapabilities(raw);
  const overallScore = calculateFeedwaterDisciplineScore(capabilityResults);
  const overallStatus = deriveFeedwaterDisciplineStatus(overallScore);
  const overallGrade = deriveFeedwaterGrade(overallScore);
  const correlationTags = evaluateFeedwaterCorrelations(capabilityResults, {
    specificGasHigh: input.externalSpecificGasHigh,
    stackLossHigh: input.externalStackLossHigh,
  });

  const businessImpactDetail = buildFeedwaterBusinessImpact(
    overallStatus,
    capabilityResults,
    {
      overallFeedwaterCondition: `Feedwater discipline score ${overallScore}/100 — Grade ${overallGrade} (${overallStatus}).`,
      mostProbableEngineeringIssue:
        correlationTags[0]?.reason ??
        capabilityResults.find((c) => c.signal === "degraded")?.engineeringInterpretation ??
        "Feedwater system operating within engineering targets.",
      highestOperationalRisk:
        capabilityResults.find((c) => c.signal === "degraded")?.operationalImpact ??
        "No elevated operational risk identified.",
      immediateRecommendedAction:
        capabilityResults.find((c) => c.signal === "degraded")?.recommendation ??
        "Continue routine feedwater monitoring.",
      preventiveRecommendation:
        "Maintain economizer cleaning schedule and condensate return integrity.",
      businessImpact: "",
      engineeringInterpretation: "",
      maintenancePriority: "",
      inspectionPriority: "",
      priorityLevel: "observation",
      topFindings: [],
      overallCondition: "",
      mostProbableIssue: "",
      mostAffectedCapability: "",
    }
  );

  const engineeringSummary = buildFeedwaterExecutiveSummary(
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

  const confidenceBreakdown = buildFeedwaterConfidenceBreakdown(
    capabilityResults,
    raw,
    correlationTags,
    {
      engineeringContextAvailable: engineeringContext !== null,
      historicalAvailable: input.historicalAvailable ?? false,
    }
  );
  const confidence = aggregateFeedwaterConfidence(confidenceBreakdown);
  const recommendationSummary = buildFeedwaterRecommendationSummary(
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

  const engineeringSignals = publishFeedwaterSignals(
    scope.equipmentId,
    timestamp,
    overallScore,
    overallStatus,
    capabilityResults,
    correlationTags
  );

  const relatedSignals = engineeringSignals.map((s) => s.signalCode);

  const evidenceSummary = buildFeedwaterEvidencePackage(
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

  const aiMetadata = buildFeedwaterAiMetadata(
    capabilityResults,
    raw,
    confidenceBreakdown,
    relatedSignals,
    relatedAssets
  );
  const historianMetadata = buildFeedwaterHistorianMetadata(
    input,
    scope,
    timestamp
  );
  const digitalTwinMetadata = buildFeedwaterDigitalTwinMetadata(engineeringContext);

  return {
    disciplineId: "feedwater",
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
    aiMetadata,
    historianMetadata,
    digitalTwinMetadata,
  };
}

export { FEEDWATER_DISCIPLINE_METADATA } from "./metadata";
export { FEEDWATER_CAPABILITY_WEIGHTS, FEEDWATER_SIGNAL_DEFINITIONS } from "./registry";
export { mapFeedwaterToHealthDiscipline } from "./map-to-health";
export {
  mapFeedwaterToDashboardSummary,
  mapFeedwaterToRecommendation,
} from "./map-to-dashboard";
export {
  mapFeedwaterToWorkspaceBreakdown,
  mapFeedwaterToWorkspace,
} from "./map-to-workspace";
export { mapFeedwaterToDrawerEvidence } from "./map-to-drawer";
export { runAllFeedwaterCapabilities } from "./capability-runner";
export type { FeedwaterIntelligenceInput, FeedwaterIntelligenceResult } from "./types";
