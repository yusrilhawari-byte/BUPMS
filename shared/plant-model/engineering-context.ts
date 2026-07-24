/**
 * Engineering Context builder.
 * Generates WHERE and HOW context for capabilities, correlation, signals, JARVIS.
 */

import { getAsset } from "./asset-registry";
import type { AssetSummary, PlantAsset } from "./asset";
import type { PlantConnection } from "./connection";
import type { ProcessFlow } from "./process-flow";
import { getPlantConnections, getPlantProcessFlows, findAssetByEquipmentId } from "./plant-registry";
import type { RelationshipTreeNode } from "./topology";
import {
  findDownstream,
  findNeighbors,
  findProcessFlowsForAsset,
  findRelatedAssets,
  findRelationshipTree,
  findUpstream,
} from "./topology-query";

export type RelatedCapabilityRef = {
  capabilityId: string;
  title: string;
  assetId: string;
};

export type RelatedSignalRef = {
  signalCode: string;
  capabilityId: string;
  assetId: string;
};

export type RelatedDocumentRef = {
  id: string;
  title: string;
  format: string;
  url: string | null;
};

export type RelatedHistoryRef = {
  id: string;
  timestamp: string;
  eventType: string;
  summary: string;
};

export type EngineeringContextRequest = {
  assetId: string;
  maxDepth?: number;
  includeCapabilities?: boolean;
  includeSignals?: boolean;
  includeDocuments?: boolean;
  includeHistory?: boolean;
};

export type EngineeringContext = {
  currentAsset: AssetSummary;
  upstreamAssets: AssetSummary[];
  downstreamAssets: AssetSummary[];
  neighborAssets: AssetSummary[];
  connectedAssets: AssetSummary[];
  relationshipTree: RelationshipTreeNode | null;
  relevantConnections: PlantConnection[];
  processFlows: ProcessFlow[];
  relatedCapabilities: RelatedCapabilityRef[];
  relatedSignals: RelatedSignalRef[];
  relatedDocuments: RelatedDocumentRef[];
  relatedHistory: RelatedHistoryRef[];
  generatedAt: string;
};

function toAssetSummary(asset: PlantAsset): AssetSummary {
  return {
    id: asset.id,
    name: asset.name,
    tag: asset.tag,
    assetType: asset.assetType,
    status: asset.status,
    location: asset.location,
  };
}

function parseRelatedCapabilities(asset: PlantAsset): RelatedCapabilityRef[] {
  const raw = asset.metadata.relatedCapabilities;
  if (!raw || typeof raw !== "string") return [];

  return raw.split(",").map((capabilityId) => ({
    capabilityId: capabilityId.trim(),
    title: capabilityId.trim().replace(/-/g, " "),
    assetId: asset.id,
  }));
}

function buildDefaultRelatedSignals(
  asset: PlantAsset
): RelatedSignalRef[] {
  const capabilities = parseRelatedCapabilities(asset);
  return capabilities.map((cap) => ({
    signalCode: `${cap.capabilityId}-signal`,
    capabilityId: cap.capabilityId,
    assetId: asset.id,
  }));
}

function buildDefaultRelatedDocuments(
  asset: PlantAsset
): RelatedDocumentRef[] {
  return [
    {
      id: `doc-${asset.id}-p&id`,
      title: `${asset.name} — P&ID Reference`,
      format: "pdf",
      url: null,
    },
  ];
}

function buildDefaultRelatedHistory(
  asset: PlantAsset
): RelatedHistoryRef[] {
  return [
    {
      id: `hist-${asset.id}-status`,
      timestamp: new Date().toISOString(),
      eventType: "status",
      summary: `Asset ${asset.name} current status: ${asset.status}.`,
    },
  ];
}

export function buildEngineeringContext(
  request: EngineeringContextRequest
): EngineeringContext | null {
  const asset = getAsset(request.assetId);
  if (!asset) return null;

  const maxDepth = request.maxDepth ?? 2;
  const upstreamAssets = findUpstream(request.assetId, maxDepth);
  const downstreamAssets = findDownstream(request.assetId, maxDepth);
  const neighborAssets = findNeighbors(request.assetId);
  const connectedAssets = findRelatedAssets(request.assetId);

  const relevantConnections = getPlantConnections().filter(
    (c) => c.source === request.assetId || c.target === request.assetId
  );

  const processFlows =
    findProcessFlowsForAsset(request.assetId).length > 0
      ? findProcessFlowsForAsset(request.assetId)
      : getPlantProcessFlows().filter((flow) =>
          flow.steps.some(
            (s) =>
              s.assetId === request.assetId ||
              upstreamAssets.some((u) => u.id === s.assetId) ||
              downstreamAssets.some((d) => d.id === s.assetId)
          )
        );

  return {
    currentAsset: toAssetSummary(asset),
    upstreamAssets,
    downstreamAssets,
    neighborAssets,
    connectedAssets,
    relationshipTree: findRelationshipTree(request.assetId, maxDepth),
    relevantConnections,
    processFlows,
    relatedCapabilities:
      request.includeCapabilities !== false
        ? parseRelatedCapabilities(asset)
        : [],
    relatedSignals:
      request.includeSignals !== false
        ? buildDefaultRelatedSignals(asset)
        : [],
    relatedDocuments:
      request.includeDocuments !== false
        ? buildDefaultRelatedDocuments(asset)
        : [],
    relatedHistory:
      request.includeHistory !== false
        ? buildDefaultRelatedHistory(asset)
        : [],
    generatedAt: new Date().toISOString(),
  };
}

export function requestEngineeringContext(
  assetId: string,
  options?: Omit<EngineeringContextRequest, "assetId">
): EngineeringContext | null {
  return buildEngineeringContext({ assetId, ...options });
}

export function requestEngineeringContextByEquipmentId(
  equipmentId: string,
  options?: Omit<EngineeringContextRequest, "assetId">
): EngineeringContext | null {
  const asset = findAssetByEquipmentId(equipmentId);
  if (!asset) return null;
  return buildEngineeringContext({ assetId: asset.id, ...options });
}
