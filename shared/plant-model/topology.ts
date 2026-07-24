/**
 * Plant topology graph types.
 */

import type { PlantAsset, AssetSummary } from "./asset";
import type { PlantConnection } from "./connection";

export type TopologyNode = {
  assetId: string;
  asset: PlantAsset;
  upstreamIds: string[];
  downstreamIds: string[];
  neighborIds: string[];
};

export type TopologyEdge = {
  connectionId: string;
  connection: PlantConnection;
  sourceId: string;
  targetId: string;
};

export type PlantTopology = {
  id: string;
  name: string;
  nodes: TopologyNode[];
  edges: TopologyEdge[];
  rootAssetIds: string[];
  builtAt: string;
};

export type RelationshipTreeNode = {
  asset: AssetSummary;
  children: RelationshipTreeNode[];
  depth: number;
};

export type AssetPath = {
  sourceId: string;
  targetId: string;
  assetIds: string[];
  connectionIds: string[];
  hops: number;
};
