import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import { TWIN_FRESHNESS_THRESHOLD_MS, TWIN_INTEGRITY_WEIGHTS } from "@/features/digital-twin/constants/twin-config";
import type {
  DigitalEquipment,
  SynchronizationSummary,
  TopologyModel,
  TwinHealthMetrics,
  TwinRelationship,
} from "@/features/digital-twin/types/twin.types";
import { clamp } from "@/features/digital-twin/shared/twin-state.mapper";

/** Calculates twin completeness from expected vs actual equipment count. */
function calculateCompleteness(
  report: EngineeringPlantStateReport,
  equipment: DigitalEquipment[]
): number {
  const expectedCount = report.plant.componentCount;
  if (expectedCount === 0) return 100;
  return clamp(Math.round((equipment.length / expectedCount) * 100), 0, 100);
}

/** Calculates twin freshness from source report timestamp. */
function calculateFreshness(sourceTimestamp: string): number {
  const sourceTime = new Date(sourceTimestamp).getTime();
  const now = Date.now();
  const ageMs = now - sourceTime;

  if (ageMs <= TWIN_FRESHNESS_THRESHOLD_MS) return 100;
  if (ageMs <= TWIN_FRESHNESS_THRESHOLD_MS * 2) return 70;
  if (ageMs <= TWIN_FRESHNESS_THRESHOLD_MS * 4) return 40;
  return 20;
}

/** Calculates twin integrity from subsystem completeness. */
function calculateIntegrity(
  equipment: DigitalEquipment[],
  topology: TopologyModel,
  relationships: TwinRelationship[],
  synchronization: SynchronizationSummary
): number {
  const equipmentScore = equipment.length > 0 ? 100 : 0;
  const topologyScore = topology.nodes.length > 1 ? 100 : 50;
  const relationshipScore = relationships.length > 0 ? 100 : 0;
  const syncScore = Math.round(synchronization.syncRate * 100);

  return clamp(
    Math.round(
      equipmentScore * TWIN_INTEGRITY_WEIGHTS.equipment +
        topologyScore * TWIN_INTEGRITY_WEIGHTS.topology +
        relationshipScore * TWIN_INTEGRITY_WEIGHTS.relationships +
        syncScore * TWIN_INTEGRITY_WEIGHTS.synchronization
    ),
    0,
    100
  );
}

/** Calculates twin health metrics from synchronized twin data. */
export function calculateTwinHealth(
  report: EngineeringPlantStateReport,
  equipment: DigitalEquipment[],
  topology: TopologyModel,
  relationships: TwinRelationship[],
  synchronization: SynchronizationSummary
): TwinHealthMetrics {
  const synchronizationHealth = Math.round(synchronization.syncRate * 100);
  const integrity = calculateIntegrity(equipment, topology, relationships, synchronization);
  const completeness = calculateCompleteness(report, equipment);
  const freshness = calculateFreshness(report.timestamp);

  return {
    synchronizationHealth,
    integrity,
    completeness,
    freshness,
  };
}

export const twinHealthEngine = {
  calculate: calculateTwinHealth,
};
