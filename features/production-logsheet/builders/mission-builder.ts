import { engineeringVariableCollectionService } from "@/features/engineering-variable-registry/services";
import {
  COLLECTION_FREQUENCY_LABELS,
  COLLECTION_METHOD_LABELS,
  SAMPLING_STRATEGY_LABELS,
} from "@/features/engineering-variable-registry/constants/collection-strategy";
import type { ShiftType, VariableWithCollectionStrategy } from "@/features/engineering-variable-registry/types";
import { sortByDisplayOrder } from "@/features/engineering-variable-registry/utils/collection-strategy";
import { areaService } from "@/features/master-data/services/area-service";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import { plantService } from "@/features/master-data/services/plant-service";
import {
  classifyObservation,
  resolveEvidenceRequired,
} from "@/features/engineering-observation/constants/evidence-policy";
import type {
  GenerateMissionInput,
  InspectionMission,
  InspectionMissionItem,
  MissionProgress,
} from "@/features/production-logsheet/types";
import { getShiftLabel, resolveCurrentShift } from "@/features/production-logsheet/utils/shift-mapper";
import { generateId } from "@/lib/core/utils/id";
import { nowIso } from "@/features/production-logsheet/utils";

function buildMissionItem(
  variable: VariableWithCollectionStrategy,
  at: Date
): InspectionMissionItem {
  const strategy = variable.collectionStrategy;
  const schedule = engineeringVariableCollectionService.findCollectionSchedule(
    resolveCurrentShift(at),
    at,
    { equipmentId: variable.equipmentId }
  );
  const scheduleEntry = schedule.find((entry) => entry.variableId === variable.id);
  const observationClassification = classifyObservation({
    variableCode: variable.code,
    variableName: variable.name,
    category: variable.category,
    dataType: variable.dataType,
  });
  const evidenceRequired = resolveEvidenceRequired({
    variableCode: variable.code,
    variableName: variable.name,
    category: variable.category,
    dataType: variable.dataType,
    observationClassification,
  });

  return {
    id: generateId("logsheet-item"),
    variableId: variable.id,
    variableCode: variable.code,
    variableName: variable.name,
    category: variable.category,
    unit: variable.unit,
    dataType: variable.dataType,
    source: variable.source,
    currentValue: null,
    target: variable.limits.target,
    warningLow: variable.limits.warningLow,
    warningHigh: variable.limits.warningHigh,
    alarmLow: variable.limits.alarmLow,
    alarmHigh: variable.limits.alarmHigh,
    editable: strategy.editable,
    required: strategy.required,
    collectionMethod: COLLECTION_METHOD_LABELS[strategy.collectionMethod],
    collectionFrequency: COLLECTION_FREQUENCY_LABELS[strategy.collectionFrequency],
    samplingStrategy: SAMPLING_STRATEGY_LABELS[strategy.samplingStrategy],
    evidenceRequired,
    observationClassification,
    status: "pending",
    dueAt: scheduleEntry?.dueAt ?? null,
    completedAt: null,
    completedBy: null,
    skipReason: null,
    validationMessage: null,
    displayOrder: strategy.displayOrder,
    estimatedMinutes: strategy.estimatedCollectionMinutes,
  };
}

export function buildMissionProgress(items: InspectionMissionItem[]): MissionProgress {
  const totalItems = items.length;
  const completed = items.filter((item) => item.status === "completed").length;
  const skipped = items.filter((item) => item.status === "skipped").length;
  const overdue = items.filter((item) => item.status === "overdue").length;
  const remaining = totalItems - completed - skipped;
  const progressPercent = totalItems === 0 ? 0 : Math.round((completed / totalItems) * 100);
  const estimatedRemainingMinutes = items
    .filter((item) => item.status === "pending" || item.status === "overdue")
    .reduce((sum, item) => sum + item.estimatedMinutes, 0);

  return {
    totalItems,
    completed,
    remaining,
    skipped,
    overdue,
    progressPercent,
    estimatedRemainingMinutes,
  };
}

export function buildInspectionMission(input: GenerateMissionInput): InspectionMission {
  const at = input.at ?? new Date();
  const shift: ShiftType = input.shift ?? resolveCurrentShift(at);
  const equipment = equipmentService.findById(input.equipmentId);
  if (!equipment) {
    throw new Error("Equipment not found.");
  }

  const plant = plantService.findById(input.plantId ?? equipment.plantId);
  const area = areaService.findById(input.areaId ?? equipment.areaId);

  const collectionQuery = {
    equipmentId: input.equipmentId,
    plantId: plant?.id,
    shift,
    at,
    ...(input.responsibleRole ? { responsibleRole: input.responsibleRole } : {}),
  };

  const shiftVariables = sortByDisplayOrder(
    engineeringVariableCollectionService.findShiftVariables(shift, collectionQuery)
  );
  const dueVariables = engineeringVariableCollectionService.findDueVariables(collectionQuery);
  const dueVariableIds = new Set(dueVariables.map((v) => v.id));

  const items = shiftVariables.map((variable) => buildMissionItem(variable, at));

  const progress = buildMissionProgress(items);
  const timestamp = nowIso();

  return {
    id: generateId("logsheet-mission"),
    shift,
    shiftLabel: getShiftLabel(shift),
    plantId: plant?.id ?? equipment.plantId,
    plantName: plant?.name ?? "—",
    areaId: area?.id ?? equipment.areaId,
    areaName: area?.name ?? "—",
    equipmentId: equipment.id,
    equipmentName: equipment.name,
    equipmentTag: equipment.tagNumber,
    status: "pending",
    progress,
    items,
    dueVariableIds: Array.from(dueVariableIds),
    completedVariableIds: [],
    overdueVariableIds: [],
    skippedVariableIds: [],
    estimatedDurationMinutes: items.reduce((sum, item) => sum + item.estimatedMinutes, 0),
    startedAt: null,
    completedAt: null,
    pausedAt: null,
    createdAt: timestamp,
    updatedAt: timestamp,
    createdBy: input.userId,
    createdByName: input.userName,
  };
}

export function refreshMissionProgress(mission: InspectionMission): InspectionMission {
  const progress = buildMissionProgress(mission.items);
  const completedVariableIds = mission.items
    .filter((item) => item.status === "completed")
    .map((item) => item.variableId);
  const skippedVariableIds = mission.items
    .filter((item) => item.status === "skipped")
    .map((item) => item.variableId);
  const overdueVariableIds = mission.items
    .filter((item) => item.status === "overdue")
    .map((item) => item.variableId);

  let status = mission.status;
  if (status === "in-progress" && progress.remaining === 0 && progress.overdue === 0) {
    status = "completed";
  } else if (status === "in-progress" && progress.overdue > 0) {
    status = "overdue";
  }

  return {
    ...mission,
    status,
    progress,
    completedVariableIds,
    skippedVariableIds,
    overdueVariableIds,
    completedAt: status === "completed" ? mission.completedAt ?? nowIso() : mission.completedAt,
    updatedAt: nowIso(),
  };
}
