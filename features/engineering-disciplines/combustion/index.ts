/**
 * Combustion Intelligence — discipline orchestrator.
 *
 * Pipeline: Collect → Normalize → Summary → Score → Priority → Signals → Evidence → Result
 */

import { requestEngineeringContextByEquipmentId } from "@/shared/plant-model";

import { runAllCombustionCapabilities } from "./capability-runner";
import { buildCombustionBusinessImpact } from "./business-impact";
import { evaluateCombustionCorrelations } from "./correlation";
import { buildCombustionEvidencePackage } from "./evidence";
import { mapCombustionToDrawerEvidence } from "./map-to-drawer-evidence";
import { COMBUSTION_DISCIPLINE_METADATA } from "./metadata";
import { normalizeCombustionCapabilities } from "./normalizer";
import { buildCombustionRecommendationSummary } from "./recommendation";
import {
  calculateDisciplineScore,
  deriveDisciplineConfidence,
  deriveDisciplineHealth,
} from "./scoring";
import { publishCombustionSignals } from "./signals";
import { buildCombustionEngineeringSummary } from "./summary";
import type {
  CombustionIntelligenceInput,
  CombustionIntelligenceResult,
} from "./types";

export function runCombustionIntelligence(
  input: CombustionIntelligenceInput = {}
): CombustionIntelligenceResult {
  const equipmentId = input.equipmentId ?? "BLR-B-002";
  const timestamp = input.timestamp ?? new Date().toISOString();

  const raw = runAllCombustionCapabilities();
  const capabilityResults = normalizeCombustionCapabilities(raw);
  const overallScore = calculateDisciplineScore(capabilityResults);
  const overallStatus = deriveDisciplineHealth(overallScore);
  const correlationTags = evaluateCombustionCorrelations(capabilityResults);
  const engineeringSummary = buildCombustionEngineeringSummary(
    overallStatus,
    overallScore,
    capabilityResults,
    correlationTags
  );
  const confidence = deriveDisciplineConfidence(capabilityResults);
  const businessImpactSummary = buildCombustionBusinessImpact(
    overallStatus,
    capabilityResults,
    engineeringSummary
  );
  const recommendationSummary = buildCombustionRecommendationSummary(
    engineeringSummary,
    capabilityResults
  );

  const engineeringContext =
    input.includeEngineeringContext !== false
      ? requestEngineeringContextByEquipmentId(equipmentId)
      : null;

  const relatedAssets = engineeringContext
    ? [
        engineeringContext.currentAsset.name,
        ...engineeringContext.upstreamAssets.map((a: { name: string }) => a.name),
        ...engineeringContext.downstreamAssets.map((a: { name: string }) => a.name),
      ]
    : [equipmentId];

  const evidenceSummary = buildCombustionEvidencePackage(
    equipmentId,
    capabilityResults,
    engineeringSummary,
    correlationTags,
    confidence,
    relatedAssets
  );

  const signals = publishCombustionSignals(
    equipmentId,
    timestamp,
    overallScore,
    overallStatus,
    capabilityResults,
    correlationTags
  );

  return {
    disciplineId: "combustion",
    equipmentId,
    timestamp,
    overallScore,
    overallStatus,
    capabilityResults,
    signals,
    correlationTags,
    evidenceSummary,
    recommendationSummary,
    businessImpactSummary,
    confidence,
    engineeringContext,
    engineeringSummary,
  };
}

export { COMBUSTION_DISCIPLINE_METADATA } from "./metadata";
export { COMBUSTION_CAPABILITY_WEIGHTS, COMBUSTION_SIGNAL_DEFINITIONS } from "./registry";
export { mapCombustionToDrawerEvidence } from "./map-to-drawer-evidence";
export { mapCombustionToRecommendation } from "./map-to-recommendation";
export { runAllCombustionCapabilities } from "./capability-runner";
export type {
  CombustionIntelligenceInput,
  CombustionIntelligenceResult,
  CombustionEngineeringSummary,
  CombustionEvidenceSummary,
  CombustionRecommendationSummary,
  NormalizedCombustionCapability,
  DisciplineHealthCategory,
  RecommendationPriority,
} from "./types";
