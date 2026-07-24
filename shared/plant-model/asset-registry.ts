/**
 * Asset Registry — single source of engineering asset definitions.
 * No duplicated asset definitions across BUPMS.
 */

import type { PlantAsset } from "./asset";

const assetMap = new Map<string, PlantAsset>();

export function registerAsset(asset: PlantAsset): void {
  assetMap.set(asset.id, asset);
}

export function registerAssets(assets: PlantAsset[]): void {
  for (const asset of assets) {
    registerAsset(asset);
  }
}

export function getAsset(id: string): PlantAsset | undefined {
  return assetMap.get(id);
}

export function getAllAssets(): PlantAsset[] {
  return Array.from(assetMap.values());
}

export function getAssetsByType(assetType: PlantAsset["assetType"]): PlantAsset[] {
  return getAllAssets().filter((a) => a.assetType === assetType);
}

export function getAssetsByParent(parentId: string): PlantAsset[] {
  return getAllAssets().filter((a) => a.parent === parentId);
}

export function getAssetByTag(tag: string): PlantAsset | undefined {
  return getAllAssets().find((a) => a.tag === tag);
}

export function hasAsset(id: string): boolean {
  return assetMap.has(id);
}

export function clearAssetRegistry(): void {
  assetMap.clear();
}
