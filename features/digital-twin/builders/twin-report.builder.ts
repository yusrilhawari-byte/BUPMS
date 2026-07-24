import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import { MAX_TWIN_SUMMARY_LINES } from "@/features/digital-twin/constants/twin-config";
import { buildDigitalTwinSnapshot } from "@/features/digital-twin/builders/twin.builder";
import type {
  DigitalTwinReport,
  DigitalTwinSnapshot,
} from "@/features/digital-twin/types/twin.types";

function buildSummary(snapshot: DigitalTwinSnapshot): string[] {
  const summary: string[] = [];
  const health = snapshot.health;

  summary.push(
    `Digital twin synchronized — integrity: ${snapshot.integrity}%, freshness: ${snapshot.freshness}%.`
  );

  summary.push(
    `${snapshot.equipment.length} equipment twin(s), ${snapshot.topology.nodes.length} topology node(s), ${snapshot.relationships.length} relationship(s).`
  );

  summary.push(
    `Synchronization: ${Math.round(snapshot.synchronization.syncRate * 100)}% (${snapshot.synchronization.fieldsSynced}/${snapshot.synchronization.totalFields} fields).`
  );

  summary.push(
    `Twin health — sync: ${health.synchronizationHealth}, completeness: ${health.completeness}, integrity: ${health.integrity}.`
  );

  const criticalEquipment = snapshot.equipment.filter(
    (e) => e.state.status === "CRITICAL"
  );
  if (criticalEquipment.length > 0) {
    summary.push(
      `Critical equipment: ${criticalEquipment.map((e) => e.name).join(", ")}`
    );
  }

  summary.push(
    `Visualization model: ${snapshot.visualization.nodes.length} nodes, ${snapshot.visualization.edges.length} edges, ${snapshot.visualization.layers.length} layers.`
  );

  return summary.slice(0, MAX_TWIN_SUMMARY_LINES);
}

/** Builds full DigitalTwinReport from plant state report. */
export function buildTwinReport(
  report: EngineeringPlantStateReport
): DigitalTwinReport {
  const snapshot = buildDigitalTwinSnapshot(report);

  return {
    digitalPlant: snapshot.digitalPlant,
    equipment: snapshot.equipment,
    topology: snapshot.topology,
    relationships: snapshot.relationships,
    synchronization: snapshot.synchronization,
    visualization: snapshot.visualization,
    health: snapshot.health,
    integrity: snapshot.integrity,
    freshness: snapshot.freshness,
    summary: buildSummary(snapshot),
    timestamp: new Date().toISOString(),
    metadata: {
      equipmentCount: snapshot.equipment.length,
      topologyNodeCount: snapshot.topology.nodes.length,
      relationshipCount: snapshot.relationships.length,
      syncRate: snapshot.synchronization.syncRate,
      synchronizationHealth: snapshot.health.synchronizationHealth,
      completeness: snapshot.health.completeness,
      integrity: snapshot.integrity,
      freshness: snapshot.freshness,
      visualizationNodeCount: snapshot.visualization.nodes.length,
      sourceReportTimestamp: report.timestamp,
      sourcePlantCode: report.plant.code,
    },
  };
}

export const twinReportBuilder = {
  build: buildTwinReport,
};
