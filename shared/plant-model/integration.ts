/**
 * EDPM integration extension points.
 * Optional contracts for capabilities, signals, correlation, evidence — no mandatory wiring.
 */

import type { EngineeringContext } from "./engineering-context";

/** Optional extension for Engineering Capability results */
export type CapabilityPlantContextExtension = {
  assetId?: string;
  equipmentId?: string;
  engineeringContext?: EngineeringContext;
};

/** Optional extension for Engineering Signals */
export type SignalPlantContextExtension = {
  assetId?: string;
};

/** Optional extension for Correlation Engine input */
export type CorrelationPlantContextExtension = {
  focusAssetId?: string;
  engineeringContext?: EngineeringContext;
};

/** Optional extension for Evidence packages */
export type EvidencePlantContextExtension = {
  assetId?: string;
  upstreamAssetIds?: string[];
  downstreamAssetIds?: string[];
};

export type PlantContextRequest = {
  assetId?: string;
  equipmentId?: string;
  includeUpstream?: boolean;
  includeDownstream?: boolean;
  maxDepth?: number;
};
