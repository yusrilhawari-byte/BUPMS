/**
 * AI, Historian, and Digital Twin readiness metadata builders.
 */

import { BOILER_HOUSE_PLANT } from "@/shared/plant-model/plant-registry";
import type { EngineeringContext } from "@/shared/plant-model";

import type { RawWaterTreatmentCapabilityResults } from "./capability-runner";
import { WATER_TREATMENT_DISCIPLINE_METADATA } from "./metadata";
import type {
  NormalizedWaterTreatmentCapability,
  WaterTreatmentAiReadyMetadata,
  WaterTreatmentConfidenceBreakdown,
  WaterTreatmentDigitalTwinMetadata,
  WaterTreatmentHistorianMetadata,
  WaterTreatmentIntelligenceInput,
} from "./types";

export function resolveWaterTreatmentScope(
  input: WaterTreatmentIntelligenceInput = {}
) {
  const equipmentId = input.equipmentId ?? "BLR-B-002";
  const plantId = input.plantId ?? BOILER_HOUSE_PLANT.id;
  const boilerId = input.boilerId ?? equipmentId;
  const areaId = input.areaId ?? "water-treatment-system";
  return { plantId, areaId, boilerId, equipmentId };
}

export function buildWaterTreatmentAiMetadata(
  capabilities: NormalizedWaterTreatmentCapability[],
  raw: RawWaterTreatmentCapabilityResults,
  confidenceBreakdown: WaterTreatmentConfidenceBreakdown,
  relatedSignals: string[],
  relatedAssets: string[]
): WaterTreatmentAiReadyMetadata {
  return {
    assumptions: [
      "Simulation inputs used when historian data unavailable.",
      "Placeholder cost factors for chemical, water, resin, and corrosion impacts.",
      "Cross-discipline correlation uses optional feedwater makeup and condensate signals.",
    ],
    formulaTrace: Object.values(raw).map(
      (c) => `${c.metadata.id}: ${c.calculation.calculationSummary}`
    ),
    engineeringReference: [
      WATER_TREATMENT_DISCIPLINE_METADATA.engineeringReference,
      ...capabilities.map((c) => c.engineeringReference),
    ],
    calculationTrace: capabilities.map(
      (c) => `${c.capabilityId} → score ${c.performanceScore}, status ${c.status}`
    ),
    ruleTrace: capabilities
      .filter((c) => c.signal === "degraded")
      .map((c) => `Rule: ${c.capabilityId} degraded — ${c.possibleRootCause}`),
    assumptionTrace: [
      "Softener and resin health based on regeneration cycle simulation.",
      "Chemical dosing consistency assumes calibrated pump setpoints.",
      "Blowdown optimization uses conductivity target band.",
    ],
    confidenceBreakdown,
    relatedCapabilities: capabilities.map((c) => c.capabilityId),
    relatedSignals,
    relatedAssets,
  };
}

export function buildWaterTreatmentHistorianMetadata(
  input: WaterTreatmentIntelligenceInput,
  scope: ReturnType<typeof resolveWaterTreatmentScope>,
  timestamp: string
): WaterTreatmentHistorianMetadata {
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

export function buildWaterTreatmentDigitalTwinMetadata(
  engineeringContext: EngineeringContext | null
): WaterTreatmentDigitalTwinMetadata {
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
