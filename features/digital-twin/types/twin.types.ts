import type { Timestamp } from "@/lib/core/types/common";
import type {
  PlantComponentStatus,
  PlantObjectIntelligence,
} from "@/features/engineering-plant-state/types/plant-state.types";

/** Digital twin template category. */
export type TwinTemplateCategory =
  | "PLANT"
  | "BOILER"
  | "STEAM"
  | "WATER"
  | "FUEL"
  | "PUMP"
  | "VALVE"
  | "FAN"
  | "EQUIPMENT"
  | "TOPOLOGY"
  | "RELATION"
  | "VISUAL";

/** Topology hierarchy level. */
export type TopologyLevel = "PLANT" | "AREA" | "SYSTEM" | "EQUIPMENT" | "COMPONENT";

/** Relationship type between twin entities. */
export type RelationshipType =
  | "PARENT_CHILD"
  | "DEPENDENCY"
  | "FLOW"
  | "COMMUNICATION"
  | "ENGINEERING";

/** Equipment type classification. */
export type DigitalEquipmentType =
  | "BOILER"
  | "SOFTENER"
  | "DEAERATOR"
  | "FEEDWATER"
  | "CONDENSATE"
  | "STEAM_HEADER"
  | "STEAM_DISTRIBUTION"
  | "STEAM_DEMAND"
  | "GAS_SYSTEM"
  | "FUEL_CONSUMPTION"
  | "COMBUSTION"
  | "ECONOMIZER"
  | "PUMP"
  | "VALVE"
  | "BLOWER"
  | "FAN"
  | "UTILITY"
  | "PLANT";

/** Synchronized twin state mirrored from plant state. */
export type TwinSynchronizedState = {
  status: PlantComponentStatus;
  health: number;
  confidence: number;
  recommendation: string | null;
  prediction: string | null;
  decision: string | null;
  optimization: string | null;
};

/** Digital equipment twin object. */
export type DigitalEquipment = {
  id: string;
  code: string;
  name: string;
  equipmentType: DigitalEquipmentType;
  parentId: string | null;
  systemId: string | null;
  areaId: string | null;
  state: TwinSynchronizedState;
  sourcePlantCode: string;
  metadata?: Record<string, unknown>;
};

/** Topology node in engineering hierarchy. */
export type TopologyNode = {
  id: string;
  code: string;
  name: string;
  level: TopologyLevel;
  parentId: string | null;
  childIds: string[];
  metadata?: Record<string, unknown>;
};

/** Engineering topology model. */
export type TopologyModel = {
  rootId: string;
  nodes: TopologyNode[];
};

/** Relationship between twin entities. */
export type TwinRelationship = {
  id: string;
  type: RelationshipType;
  sourceId: string;
  targetId: string;
  label: string;
  metadata?: Record<string, unknown>;
};

/** Single synchronization field record. */
export type SynchronizationRecord = {
  equipmentId: string;
  field: keyof TwinSynchronizedState;
  sourceValue: string | number | null;
  twinValue: string | number | null;
  synchronized: boolean;
};

/** Synchronization summary. */
export type SynchronizationSummary = {
  records: SynchronizationRecord[];
  syncRate: number;
  fieldsSynced: number;
  totalFields: number;
  lastSyncTimestamp: Timestamp;
};

/** Twin health metrics. */
export type TwinHealthMetrics = {
  synchronizationHealth: number;
  integrity: number;
  completeness: number;
  freshness: number;
};

/** Pure visualization node (no React/SVG/Canvas). */
export type VisualizationNode = {
  id: string;
  label: string;
  level: TopologyLevel;
  group: string;
  stateIndicator: PlantComponentStatus;
  health: number;
  confidence: number;
  coordinates: { x: number; y: number; z: number };
};

/** Pure visualization edge. */
export type VisualizationEdge = {
  id: string;
  sourceId: string;
  targetId: string;
  relationshipType: RelationshipType;
  label: string;
};

/** Pure visualization layer. */
export type VisualizationLayer = {
  id: string;
  name: string;
  nodeIds: string[];
  visible: boolean;
  order: number;
};

/** Visualization-ready model (pure data objects only). */
export type VisualizationModel = {
  nodes: VisualizationNode[];
  edges: VisualizationEdge[];
  layers: VisualizationLayer[];
  metadata?: Record<string, unknown>;
};

/** Digital plant twin root object. */
export type DigitalPlant = {
  id: string;
  code: string;
  name: string;
  topology: TopologyModel;
  equipment: DigitalEquipment[];
  relationships: TwinRelationship[];
  state: TwinSynchronizedState;
  health: number;
  confidence: number;
  synchronization: SynchronizationSummary;
  metadata?: Record<string, unknown>;
};

/** Digital twin snapshot for builder. */
export type DigitalTwinSnapshot = {
  digitalPlant: DigitalPlant;
  equipment: DigitalEquipment[];
  topology: TopologyModel;
  relationships: TwinRelationship[];
  synchronization: SynchronizationSummary;
  visualization: VisualizationModel;
  health: TwinHealthMetrics;
  integrity: number;
  freshness: number;
};

/** Digital twin report output. */
export type DigitalTwinReport = {
  digitalPlant: DigitalPlant;
  equipment: DigitalEquipment[];
  topology: TopologyModel;
  relationships: TwinRelationship[];
  synchronization: SynchronizationSummary;
  visualization: VisualizationModel;
  health: TwinHealthMetrics;
  integrity: number;
  freshness: number;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Digital twin template in registry. */
export type TwinTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: TwinTemplateCategory;
  equipmentType: DigitalEquipmentType | null;
  systemArea: string;
  topologyLevel: TopologyLevel | null;
  defaultLayer: number;
  tags: string[];
};

/** Plant component source for twin mapping. */
export type PlantComponentSource = {
  id: string;
  code: string;
  name: string;
  status: PlantComponentStatus;
  health: number;
  confidence: number;
  intelligence: PlantObjectIntelligence;
  equipmentType: DigitalEquipmentType;
  systemArea: string;
  metadata?: Record<string, unknown>;
};
