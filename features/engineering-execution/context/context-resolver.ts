import { equipmentService } from "@/features/master-data/services/equipment-service";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";
import type { EngineeringContext } from "@/features/engineering-execution/types";
import { nowIso } from "@/features/engineering-execution/utils";

export function resolveEngineeringContext(snapshot: EngineeringSnapshot): EngineeringContext {
  const equipment = equipmentService.findById(snapshot.equipmentId);

  return {
    plantId: snapshot.plantId,
    plantName: snapshot.plantName,
    areaId: snapshot.areaId,
    areaName: snapshot.areaName,
    equipmentId: snapshot.equipmentId,
    equipmentName: snapshot.equipmentName,
    equipmentType: snapshot.equipmentType,
    missionId: snapshot.missionId,
    routeId: snapshot.routeId,
    checkpointId: snapshot.checkpointId,
    shift: snapshot.shift,
    shiftLabel: snapshot.shiftLabel,
    operatorId: snapshot.operatorId,
    operatorName: snapshot.operatorName,
    timestamp: snapshot.committedAt ?? nowIso(),
    operationalMode: equipment?.equipmentStatus ?? "operational",
    productionState: snapshot.metadata.productionState ?? "normal",
    maintenanceState: snapshot.metadata.maintenanceState ?? "none",
    snapshotId: snapshot.id,
    snapshotMetadata: snapshot.metadata,
  };
}

export function validateExecutionContext(context: EngineeringContext): string[] {
  const errors: string[] = [];
  if (!context.plantId) errors.push("Plant context required.");
  if (!context.equipmentId) errors.push("Equipment context required.");
  if (!context.snapshotId) errors.push("Snapshot context required.");
  return errors;
}
