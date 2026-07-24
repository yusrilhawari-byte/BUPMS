/**
 * Topology Query — reusable graph navigation functions.
 */

import { getAsset } from "./asset-registry";
import type { AssetSummary } from "./asset";
import { getPlantConnections, getPlantProcessFlows } from "./plant-registry";
import type { AssetPath } from "./topology";
import {
  buildRelationshipTree,
  getConnectedAssetIds,
  getDownstreamAssetIds,
  getNeighborAssetIds,
  getUpstreamAssetIds,
  resolveAssetSummaries,
} from "./topology-builder";

export function findUpstream(
  assetId: string,
  depth = 1
): AssetSummary[] {
  if (depth <= 0) return [];

  const visited = new Set<string>();
  const result: string[] = [];
  let frontier = [assetId];

  for (let d = 0; d < depth; d++) {
    const next: string[] = [];
    for (const id of frontier) {
      for (const upstreamId of getUpstreamAssetIds(id)) {
        if (!visited.has(upstreamId)) {
          visited.add(upstreamId);
          result.push(upstreamId);
          next.push(upstreamId);
        }
      }
    }
    frontier = next;
  }

  return resolveAssetSummaries(result);
}

export function findDownstream(
  assetId: string,
  depth = 1
): AssetSummary[] {
  if (depth <= 0) return [];

  const visited = new Set<string>();
  const result: string[] = [];
  let frontier = [assetId];

  for (let d = 0; d < depth; d++) {
    const next: string[] = [];
    for (const id of frontier) {
      for (const downstreamId of getDownstreamAssetIds(id)) {
        if (!visited.has(downstreamId)) {
          visited.add(downstreamId);
          result.push(downstreamId);
          next.push(downstreamId);
        }
      }
    }
    frontier = next;
  }

  return resolveAssetSummaries(result);
}

export function findNeighbors(assetId: string): AssetSummary[] {
  return resolveAssetSummaries(getNeighborAssetIds(assetId));
}

export function findConnected(assetId: string): AssetSummary[] {
  return resolveAssetSummaries(getConnectedAssetIds(assetId));
}

export function findPath(
  sourceId: string,
  targetId: string
): AssetPath | null {
  if (sourceId === targetId) {
    return {
      sourceId,
      targetId,
      assetIds: [sourceId],
      connectionIds: [],
      hops: 0,
    };
  }

  const connections = getPlantConnections();
  const queue: { assetId: string; path: string[]; connPath: string[] }[] = [
    { assetId: sourceId, path: [sourceId], connPath: [] },
  ];
  const visited = new Set<string>([sourceId]);

  while (queue.length > 0) {
    const current = queue.shift()!;

    const outgoing = connections.filter((c) => c.source === current.assetId);
    const incoming = connections.filter((c) => c.target === current.assetId);

    const edges = [
      ...outgoing.map((c) => ({
        nextId: c.target,
        connId: c.id,
      })),
      ...incoming.map((c) => ({
        nextId: c.source,
        connId: c.id,
      })),
    ];

    for (const edge of edges) {
      if (visited.has(edge.nextId)) continue;

      const newPath = [...current.path, edge.nextId];
      const newConnPath = [...current.connPath, edge.connId];

      if (edge.nextId === targetId) {
        return {
          sourceId,
          targetId,
          assetIds: newPath,
          connectionIds: newConnPath,
          hops: newPath.length - 1,
        };
      }

      visited.add(edge.nextId);
      queue.push({
        assetId: edge.nextId,
        path: newPath,
        connPath: newConnPath,
      });
    }
  }

  return null;
}

export function findRelatedAssets(assetId: string): AssetSummary[] {
  const asset = getAsset(assetId);
  if (!asset) return [];

  const related = new Set<string>([
    ...getConnectedAssetIds(assetId),
    ...asset.children,
  ]);

  if (asset.parent) {
    related.add(asset.parent);
  }

  related.delete(assetId);

  return resolveAssetSummaries(Array.from(related));
}

export function findProcessFlowsForAsset(assetId: string) {
  return getPlantProcessFlows().filter((flow) =>
    flow.steps.some((step) => step.assetId === assetId)
  );
}

export function findRelationshipTree(
  assetId: string,
  maxDepth = 3
) {
  const asset = getAsset(assetId);
  const rootId = asset?.parent ?? assetId;
  return buildRelationshipTree(rootId, maxDepth);
}
