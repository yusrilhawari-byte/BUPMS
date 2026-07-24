/**
 * Engineering Digital Plant Model (EDPM) — public API.
 */

export type { PlantAsset, AssetSummary } from "./asset";
export { ASSET_TYPES, ASSET_TYPE_LABELS } from "./asset-type";
export type { AssetType } from "./asset-type";
export { ASSET_STATUSES, ASSET_STATUS_LABELS } from "./asset-status";
export type { AssetStatus } from "./asset-status";

export {
  registerAsset,
  registerAssets,
  getAsset,
  getAllAssets,
  getAssetsByType,
  getAssetsByParent,
  getAssetByTag,
  hasAsset,
} from "./asset-registry";

export type { PlantConnection } from "./connection";
export {
  CONNECTION_TYPES,
  CONNECTION_TYPE_LABELS,
} from "./connection-type";
export type { ConnectionType, FlowDirection } from "./connection-type";

export type { ProcessFlow, ProcessFlowStep, ProcessFlowSegment } from "./process-flow";

export type {
  TopologyNode,
  TopologyEdge,
  PlantTopology,
  RelationshipTreeNode,
  AssetPath,
} from "./topology";

export {
  buildTopology,
  buildRelationshipTree,
  getUpstreamAssetIds,
  getDownstreamAssetIds,
  getNeighborAssetIds,
  getConnectedAssetIds,
  resolveAssetSummaries,
} from "./topology-builder";

export {
  findUpstream,
  findDownstream,
  findNeighbors,
  findConnected,
  findPath,
  findRelatedAssets,
  findProcessFlowsForAsset,
  findRelationshipTree,
} from "./topology-query";

export type {
  EngineeringContext,
  EngineeringContextRequest,
  RelatedCapabilityRef,
  RelatedSignalRef,
  RelatedDocumentRef,
  RelatedHistoryRef,
} from "./engineering-context";

export {
  buildEngineeringContext,
  requestEngineeringContext,
  requestEngineeringContextByEquipmentId,
} from "./engineering-context";

export type { PlantModel } from "./plant-registry";
export {
  BOILER_HOUSE_PLANT,
  initializePlantRegistry,
  getActivePlant,
  getPlantAssets,
  getPlantConnections,
  getPlantProcessFlows,
  registerPlant,
  getEquipmentIdForAsset,
  findAssetByEquipmentId,
} from "./plant-registry";

export type {
  CapabilityPlantContextExtension,
  SignalPlantContextExtension,
  CorrelationPlantContextExtension,
  EvidencePlantContextExtension,
  PlantContextRequest,
} from "./integration";
