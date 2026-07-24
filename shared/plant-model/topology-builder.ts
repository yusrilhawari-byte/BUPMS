/**
 * Topology Builder — generates plant topology graph from registry.
 * No calculations. Graph construction only.
 */

import { getAsset, getAllAssets } from "./asset-registry";
import type { AssetSummary, PlantAsset } from "./asset";
import {
  getPlantConnections,
  getActivePlant,
  initializePlantRegistry,
} from "./plant-registry";
import type {
  PlantTopology,
  TopologyEdge,
  TopologyNode,
  RelationshipTreeNode,
} from "./topology";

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

function getForwardConnections(assetId: string) {
  return getPlantConnections().filter(
    (c) => c.source === assetId && c.direction !== "reverse"
  );
}

function getReverseConnections(assetId: string) {
  return getPlantConnections().filter(
    (c) => c.target === assetId && c.direction !== "reverse"
  );
}

function getBidirectionalConnections(assetId: string) {
  return getPlantConnections().filter(
    (c) =>
      c.direction === "bidirectional" &&
      (c.source === assetId || c.target === assetId)
  );
}

export function getUpstreamAssetIds(assetId: string): string[] {
  const upstream = new Set<string>();

  for (const conn of getReverseConnections(assetId)) {
    upstream.add(conn.source);
  }

  for (const conn of getBidirectionalConnections(assetId)) {
    upstream.add(conn.source === assetId ? conn.target : conn.source);
  }

  return Array.from(upstream);
}

export function getDownstreamAssetIds(assetId: string): string[] {
  const downstream = new Set<string>();

  for (const conn of getForwardConnections(assetId)) {
    downstream.add(conn.target);
  }

  for (const conn of getBidirectionalConnections(assetId)) {
    downstream.add(conn.source === assetId ? conn.target : conn.source);
  }

  return Array.from(downstream);
}

export function getNeighborAssetIds(assetId: string): string[] {
  const neighbors = new Set<string>([
    ...getUpstreamAssetIds(assetId),
    ...getDownstreamAssetIds(assetId),
  ]);
  neighbors.delete(assetId);
  return Array.from(neighbors);
}

export function getConnectedAssetIds(assetId: string): string[] {
  const connected = new Set<string>();

  for (const conn of getPlantConnections()) {
    if (conn.source === assetId) connected.add(conn.target);
    if (conn.target === assetId) connected.add(conn.source);
  }

  return Array.from(connected);
}

export function buildTopology(
  plantId?: string
): PlantTopology {
  initializePlantRegistry();
  const plant = getActivePlant();
  const assets = getAllAssets();
  const connections = getPlantConnections();

  const nodes: TopologyNode[] = assets.map((asset) => ({
    assetId: asset.id,
    asset,
    upstreamIds: getUpstreamAssetIds(asset.id),
    downstreamIds: getDownstreamAssetIds(asset.id),
    neighborIds: getNeighborAssetIds(asset.id),
  }));

  const edges: TopologyEdge[] = connections.map((connection) => ({
    connectionId: connection.id,
    connection,
    sourceId: connection.source,
    targetId: connection.target,
  }));

  const childIds = new Set(assets.flatMap((a) => a.children));
  const rootAssetIds = assets
    .filter((a) => !a.parent && !childIds.has(a.id))
    .map((a) => a.id);

  const rootsFromHierarchy = assets
    .filter((a) => a.parent === null)
    .map((a) => a.id);

  return {
    id: plantId ?? plant.id,
    name: plant.name,
    nodes,
    edges,
    rootAssetIds:
      rootsFromHierarchy.length > 0 ? rootsFromHierarchy : rootAssetIds,
    builtAt: new Date().toISOString(),
  };
}

export function buildRelationshipTree(
  rootAssetId: string,
  maxDepth = 5
): RelationshipTreeNode | null {
  const root = getAsset(rootAssetId);
  if (!root) return null;

  function buildNode(
    asset: PlantAsset,
    depth: number
  ): RelationshipTreeNode {
    const children =
      depth < maxDepth
        ? asset.children
            .map((childId) => getAsset(childId))
            .filter((a): a is PlantAsset => a !== undefined)
            .map((child) => buildNode(child, depth + 1))
        : [];

    return {
      asset: toAssetSummary(asset),
      children,
      depth,
    };
  }

  return buildNode(root, 0);
}

export function resolveAssetSummaries(
  assetIds: string[]
): AssetSummary[] {
  return assetIds
    .map((id) => getAsset(id))
    .filter((a): a is PlantAsset => a !== undefined)
    .map(toAssetSummary);
}
