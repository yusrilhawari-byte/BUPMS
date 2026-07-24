/**
 * Engineering asset model.
 * Represents a physical plant asset in the EDPM.
 */

import type { AssetType } from "./asset-type";
import type { AssetStatus } from "./asset-status";

export type PlantAsset = {
  id: string;
  name: string;
  tag: string;
  assetType: AssetType;
  description: string;
  manufacturer: string;
  model: string;
  capacity: string;
  location: string;
  status: AssetStatus;
  parent: string | null;
  children: string[];
  metadata: Record<string, string | number | boolean>;
};

export type AssetSummary = Pick<
  PlantAsset,
  "id" | "name" | "tag" | "assetType" | "status" | "location"
>;
