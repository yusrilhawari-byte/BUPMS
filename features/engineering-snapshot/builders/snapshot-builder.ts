import { getShiftLabel } from "@/features/production-logsheet/utils/shift-mapper";
import { areaService } from "@/features/master-data/services/area-service";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import { plantService } from "@/features/master-data/services/plant-service";
import type { CreateSnapshotInput, EngineeringSnapshot } from "@/features/engineering-snapshot/types";
import { emptyValidationSummary, nowIso } from "@/features/engineering-snapshot/utils/snapshot-validation";
import { generateId } from "@/lib/core/utils/id";

export function buildSnapshot(input: CreateSnapshotInput): EngineeringSnapshot {
  const equipment = equipmentService.findById(input.equipmentId);
  const plant = plantService.findById(input.plantId ?? equipment?.plantId ?? "");
  const area = areaService.findById(input.areaId ?? equipment?.areaId ?? "");
  const timestamp = nowIso();

  return {
    id: generateId("snapshot"),
    missionId: input.missionId,
    routeId: input.routeId ?? null,
    checkpointId: input.checkpointId ?? null,
    equipmentId: input.equipmentId,
    equipmentName: equipment?.name ?? "—",
    equipmentType: equipment?.typeId ?? "—",
    plantId: plant?.id ?? equipment?.plantId ?? "",
    plantName: plant?.name ?? "—",
    areaId: area?.id ?? equipment?.areaId ?? "",
    areaName: area?.name ?? "—",
    shift: input.shift,
    shiftLabel: getShiftLabel(input.shift),
    operatorId: input.operatorId,
    operatorName: input.operatorName,
    createdAt: timestamp,
    completedAt: null,
    committedAt: null,
    observationCount: 0,
    observationIds: [],
    engineeringVariables: [],
    engineeringValues: [],
    status: "building",
    validationSummary: emptyValidationSummary(),
    metadata: input.metadata ?? {},
    updatedAt: timestamp,
  };
}
