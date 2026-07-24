// Types
export type {
  TwinTemplateCategory,
  TopologyLevel,
  RelationshipType,
  DigitalEquipmentType,
  TwinSynchronizedState,
  DigitalEquipment,
  TopologyNode,
  TopologyModel,
  TwinRelationship,
  SynchronizationRecord,
  SynchronizationSummary,
  TwinHealthMetrics,
  VisualizationNode,
  VisualizationEdge,
  VisualizationLayer,
  VisualizationModel,
  DigitalPlant,
  DigitalTwinSnapshot,
  DigitalTwinReport,
  TwinTemplate,
  PlantComponentSource,
} from "@/features/digital-twin/types";

// Constants
export {
  MAX_TWIN_SUMMARY_LINES,
  TWIN_FRESHNESS_THRESHOLD_MS,
  TWIN_INTEGRITY_WEIGHTS,
  VISUALIZATION_LAYER_ORDER,
  DEFAULT_TWIN_PLANT_CODE,
  SYSTEM_AREAS,
  VISUALIZATION_COORDINATE_SPACING,
} from "@/features/digital-twin/constants";

// Shared
export {
  validatePlantStateReportInput,
  clamp,
  mapToSynchronizedState,
  extractPlantComponentSources,
  createValidator,
  type ValidationResult,
} from "@/features/digital-twin/shared";

// Plant Twin
export {
  buildDigitalPlant,
  buildPlantTwinState,
  plantTwinBuilder,
} from "@/features/digital-twin/plant/plant-twin.builder";

// Equipment Twin
export {
  buildEquipmentTwin,
  buildAllEquipmentTwins,
  equipmentTwinBuilder,
} from "@/features/digital-twin/equipment/equipment-twin.builder";

// State Synchronization
export {
  synchronizeEquipmentState,
  resynchronizeEquipment,
  stateSyncEngine,
} from "@/features/digital-twin/sync/state-sync.engine";

// Topology
export {
  generateTopology,
  topologyEngine,
} from "@/features/digital-twin/topology/topology.engine";

// Relationships
export {
  generateRelationships,
  relationshipEngine,
} from "@/features/digital-twin/relationship/relationship.engine";

// Twin Health
export {
  calculateTwinHealth,
  twinHealthEngine,
} from "@/features/digital-twin/health/twin-health.engine";

// Visualization
export {
  buildVisualizationModel,
  visualizationBuilder,
} from "@/features/digital-twin/visualization/visualization.builder";

// Builders
export {
  buildDigitalTwinSnapshot,
  twinBuilder,
} from "@/features/digital-twin/builders/twin.builder";

export {
  buildTwinReport,
  twinReportBuilder,
} from "@/features/digital-twin/builders/twin-report.builder";

// Registry
export {
  TwinRegistry,
  twinRegistry,
} from "@/features/digital-twin/registry/twin-registry";

export { SEED_TWIN_TEMPLATES } from "@/features/digital-twin/registry/seed-twin";

// Services
export {
  DigitalTwinService,
  digitalTwinService,
  buildTwinReportFromPlantState,
} from "@/features/digital-twin/services/digital-twin.service";
