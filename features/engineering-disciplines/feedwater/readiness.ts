/**
 * AI, Historian, and Digital Twin readiness metadata builders.
 * Contracts only — no external system implementation.
 */

import { BOILER_HOUSE_PLANT } from "@/shared/plant-model/plant-registry";
import type { EngineeringContext } from "@/shared/plant-model";

import { FEEDWATER_DISCIPLINE_METADATA } from "./metadata";
import type {
  FeedwaterAiReadyMetadata,
  FeedwaterConfidenceBreakdown,
  FeedwaterDigitalTwinMetadata,
  FeedwaterHistorianMetadata,
  FeedwaterIntelligenceInput,
  NormalizedFeedwaterCapability,
} from "./types";
import type { RawFeedwaterCapabilityResults } from "./capability-runner";

export function resolveFeedwaterScope(input: FeedwaterIntelligenceInput = {}) {
  const equipmentId = input.equipmentId ?? "BLR-B-002";
  const plantId = input.plantId ?? BOILER_HOUSE_PLANT.id;
  const boilerId = input.boilerId ?? equipmentId;
  const areaId = input.areaId ?? "feedwater-system";
  return { plantId, areaId, boilerId, equipmentId };
}

export function buildFeedwaterAiMetadata(
  capabilities: NormalizedFeedwaterCapability[],
  raw: RawFeedwaterCapabilityResults,
  confidenceBreakdown: FeedwaterConfidenceBreakdown,
  relatedSignals: string[],
  relatedAssets: string[]
): FeedwaterAiReadyMetadata {
  const formulaTrace = Object.values(raw).map(
    (c) => `${c.metadata.id}: ${c.calculation.calculationSummary}`
  );
  const calculationTrace = capabilities.map(
    (c) => `${c.capabilityId} → score ${c.performanceScore}, status ${c.status}`
  );
  const ruleTrace = capabilities
    .filter((c) => c.signal === "degraded")
    .map((c) => `Rule: ${c.capabilityId} degraded — ${c.possibleRootCause}`);

  return {
    assumptions: [
      "Simulation inputs used when historian data unavailable.",
      "Placeholder cost factors for fuel, steam, water, and chemical impacts.",
      "Cross-discipline correlation uses optional external combustion signals.",
    ],
    formulaTrace,
    engineeringReference: [
      FEEDWATER_DISCIPLINE_METADATA.engineeringReference,
      ...capabilities.map((c) => c.engineeringReference),
    ],
    calculationTrace,
    ruleTrace,
    confidenceBreakdown,
    relatedCapabilities: capabilities.map((c) => c.capabilityId),
    relatedSignals,
    relatedAssets,
  };
}

export function buildFeedwaterHistorianMetadata(
  input: FeedwaterIntelligenceInput,
  scope: ReturnType<typeof resolveFeedwaterScope>,
  timestamp: string
): FeedwaterHistorianMetadata {
  return {
    snapshotId: input.snapshotId,
    timestamp,
    plantId: scope.plantId,
    boilerId: scope.boilerId,
    equipmentId: scope.equipmentId,
    runtimeHours: input.runtimeHours,
    shift: input.shift,
    operator: input.operator,
  };
}

export function buildFeedwaterDigitalTwinMetadata(
  engineeringContext: EngineeringContext | null
): FeedwaterDigitalTwinMetadata {
  if (!engineeringContext) {
    return {
      assetContext: null,
      operatingMode: null,
      upstreamAssets: [],
      downstreamAssets: [],
      topologyPath: [],
    };
  }

  return {
    assetContext: engineeringContext.currentAsset.name,
    operatingMode: engineeringContext.currentAsset.status,
    upstreamAssets: engineeringContext.upstreamAssets.map((a) => a.name),
    downstreamAssets: engineeringContext.downstreamAssets.map((a) => a.name),
    topologyPath: [
      ...engineeringContext.upstreamAssets.map((a) => a.name),
      engineeringContext.currentAsset.name,
      ...engineeringContext.downstreamAssets.map((a) => a.name),
    ],
  };
}
