import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import type {
  DigitalTwinReport,
  DigitalTwinSnapshot,
  TopologyModel,
  VisualizationModel,
} from "@/features/digital-twin/types/twin.types";
import { buildDigitalTwinSnapshot } from "@/features/digital-twin/builders/twin.builder";
import { buildTwinReport } from "@/features/digital-twin/builders/twin-report.builder";
import { calculateTwinHealth } from "@/features/digital-twin/health/twin-health.engine";
import { generateTopology } from "@/features/digital-twin/topology/topology.engine";
import { twinRegistry } from "@/features/digital-twin/registry/twin-registry";
import {
  extractPlantComponentSources,
  validatePlantStateReportInput,
} from "@/features/digital-twin/shared/twin-state.mapper";
import {
  resynchronizeEquipment,
  synchronizeEquipmentState,
} from "@/features/digital-twin/sync/state-sync.engine";
import { buildAllEquipmentTwins } from "@/features/digital-twin/equipment/equipment-twin.builder";
import { buildVisualizationModel } from "@/features/digital-twin/visualization/visualization.builder";
import { generateRelationships } from "@/features/digital-twin/relationship/relationship.engine";
import { SYSTEM_AREAS } from "@/features/digital-twin/constants/twin-config";
import { generateId } from "@/lib/core/utils/id";

/**
 * Stateless digital twin service — consumes EngineeringPlantStateReport only.
 * Mirrors canonical plant state into a virtual engineering model.
 */
export class DigitalTwinService {
  buildTwin(
    report: EngineeringPlantStateReport
  ): Result<DigitalTwinSnapshot> {
    const validation = validatePlantStateReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid plant state report.");
    }

    const snapshot = buildDigitalTwinSnapshot(report);
    return ok(snapshot, "Digital twin snapshot built.");
  }

  buildTwinReport(
    report: EngineeringPlantStateReport
  ): Result<DigitalTwinReport> {
    const validation = validatePlantStateReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid plant state report.");
    }

    const twinReport = buildTwinReport(report);
    return ok(twinReport, "Digital twin report built.");
  }

  synchronize(report: EngineeringPlantStateReport): DigitalTwinSnapshot {
    const sources = extractPlantComponentSources(report);
    const registry = twinRegistry.list();

    const areaIds: Record<string, string> = {};
    const systemIds: Record<string, string> = {};
    for (const area of Object.values(SYSTEM_AREAS)) {
      const id = generateId();
      areaIds[area] = id;
      systemIds[area] = id;
    }

    const equipment = resynchronizeEquipment(
      buildAllEquipmentTwins(sources, registry, areaIds, systemIds, generateId()),
      sources
    );

    const { topology } = generateTopology(report, equipment, registry);
    const synchronization = synchronizeEquipmentState(equipment, sources);
    const relationships = generateRelationships(topology, equipment, registry);
    const health = calculateTwinHealth(
      report,
      equipment,
      topology,
      relationships,
      synchronization
    );
    const visualization = buildVisualizationModel(
      topology,
      equipment,
      relationships,
      registry
    );

    const baseSnapshot = buildDigitalTwinSnapshot(report);

    return {
      ...baseSnapshot,
      equipment,
      synchronization,
      health,
      integrity: health.integrity,
      freshness: health.freshness,
      visualization,
    };
  }

  generateTopology(report: EngineeringPlantStateReport): TopologyModel {
    const snapshot = buildDigitalTwinSnapshot(report);
    return snapshot.topology;
  }

  generateVisualizationModel(report: EngineeringPlantStateReport): VisualizationModel {
    const snapshot = buildDigitalTwinSnapshot(report);
    return snapshot.visualization;
  }

  calculateTwinHealth(report: EngineeringPlantStateReport) {
    const snapshot = buildDigitalTwinSnapshot(report);
    return snapshot.health;
  }

  summarize(report: EngineeringPlantStateReport): string[] {
    const twinReport = buildTwinReport(report);
    return twinReport.summary;
  }
}

export const digitalTwinService = new DigitalTwinService();

/** Convenience: build DigitalTwinReport directly from plant state report. */
export function buildTwinReportFromPlantState(
  report: EngineeringPlantStateReport
): Result<DigitalTwinReport> {
  return digitalTwinService.buildTwinReport(report);
}
