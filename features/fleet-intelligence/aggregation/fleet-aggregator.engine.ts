import type {
  FleetAggregate,
  FleetPlantSummary,
  FleetTemplate,
} from "@/features/fleet-intelligence/types/fleet.types";

/** Aggregates all plant summaries into fleet-level summary. */
export function aggregateFleet(
  plants: FleetPlantSummary[],
  templates: FleetTemplate[]
): FleetAggregate {
  const aggregationTemplate = templates.find((t) => t.category === "AGGREGATION");

  const plantCount = plants.length;
  const totalEquipment = plants.reduce((s, p) => s + p.equipmentCount, 0);

  const average = (fn: (p: FleetPlantSummary) => number) =>
    plantCount > 0
      ? Math.round(plants.reduce((s, p) => s + fn(p), 0) / plantCount)
      : 0;

  return {
    plantCount,
    totalEquipment,
    averageHealth: average((p) => p.health),
    averageConfidence: average((p) => p.confidence),
    averageIntegrity: average((p) => p.integrity),
    averageFreshness: average((p) => p.freshness),
    averageSyncRate: average((p) => p.syncRate),
    plants,
    ...(aggregationTemplate ? {} : {}),
  };
}

export const fleetAggregator = {
  aggregate: aggregateFleet,
};
