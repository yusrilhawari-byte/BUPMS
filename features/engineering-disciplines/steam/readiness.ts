/**
 * AI, Historian, and Digital Twin readiness metadata builders.
 */

import { BOILER_HOUSE_PLANT } from "@/shared/plant-model/plant-registry";
import type { EngineeringContext } from "@/shared/plant-model";

import { STEAM_DISCIPLINE_METADATA } from "./metadata";
import type {
  NormalizedSteamCapability,
  SteamAiReadyMetadata,
  SteamConfidenceBreakdown,
  SteamDigitalTwinMetadata,
  SteamHistorianMetadata,
  SteamIntelligenceInput,
} from "./types";
import type { RawSteamCapabilityResults } from "./capability-runner";

export function resolveSteamScope(input: SteamIntelligenceInput = {}) {
  const equipmentId = input.equipmentId ?? "BLR-B-002";
  const plantId = input.plantId ?? BOILER_HOUSE_PLANT.id;
  const boilerId = input.boilerId ?? equipmentId;
  const areaId = input.areaId ?? "steam-system";
  return { plantId, areaId, boilerId, equipmentId };
}

export function buildSteamAiMetadata(
  capabilities: NormalizedSteamCapability[],
  raw: RawSteamCapabilityResults,
  confidenceBreakdown: SteamConfidenceBreakdown,
  relatedSignals: string[],
  relatedAssets: string[]
): SteamAiReadyMetadata {
  return {
    assumptions: [
      "Simulation inputs used when historian data unavailable.",
      "Placeholder cost factors for steam, fuel, and energy impacts.",
      "Cross-discipline correlation uses optional combustion and feedwater health signals.",
    ],
    formulaTrace: Object.values(raw).map((c) => `${c.metadata.id}: ${c.calculation.calculationSummary}`),
    engineeringReference: [
      STEAM_DISCIPLINE_METADATA.engineeringReference,
      ...capabilities.map((c) => c.engineeringReference),
    ],
    calculationTrace: capabilities.map((c) => `${c.capabilityId} → score ${c.performanceScore}, status ${c.status}`),
    ruleTrace: capabilities
      .filter((c) => c.signal === "degraded")
      .map((c) => `Rule: ${c.capabilityId} degraded — ${c.possibleRootCause}`),
    confidenceBreakdown,
    relatedCapabilities: capabilities.map((c) => c.capabilityId),
    relatedSignals,
    relatedAssets,
  };
}

export function buildSteamHistorianMetadata(
  input: SteamIntelligenceInput,
  scope: ReturnType<typeof resolveSteamScope>,
  timestamp: string
): SteamHistorianMetadata {
  return {
    snapshotId: input.snapshotId,
    timestamp,
    plantId: scope.plantId,
    areaId: scope.areaId,
    boilerId: scope.boilerId,
    equipmentId: scope.equipmentId,
    runtimeHours: input.runtimeHours,
    shift: input.shift,
    operator: input.operator,
  };
}

export function buildSteamDigitalTwinMetadata(
  engineeringContext: EngineeringContext | null
): SteamDigitalTwinMetadata {
  if (!engineeringContext) {
    return { assetContext: null, operatingMode: null, upstreamAssets: [], downstreamAssets: [], topologyPath: [] };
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
