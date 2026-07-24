import {
  ROUTE_TEMPLATE_BOILER_HOUSE,
  ROUTE_TEMPLATES,
} from "@/features/production-logsheet/constants/route-order";
import {
  buildInspectionMission,
  buildMissionProgress,
} from "@/features/production-logsheet/builders/mission-builder";
import type {
  CheckpointGroup,
  GenerateRouteInput,
  InspectionCheckpoint,
  InspectionRoute,
} from "@/features/production-logsheet/types/route";
import { buildCheckpointProgress, buildRouteProgress } from "@/features/production-logsheet/utils/checkpoint-progress";
import { resolveRouteEquipment } from "@/features/production-logsheet/utils/route-resolver";
import { getShiftLabel, resolveCurrentShift } from "@/features/production-logsheet/utils/shift-mapper";
import { areaService } from "@/features/master-data/services/area-service";
import { plantService } from "@/features/master-data/services/plant-service";
import { productionLogsheetService } from "@/features/production-logsheet/services/production-logsheet-service";
import { validateInspectionRouteIntegrity } from "@/features/production-logsheet/validators/route-integrity";
import { generateId } from "@/lib/core/utils/id";
import { nowIso } from "@/features/production-logsheet/utils";

function buildCheckpointGroups(checkpoints: InspectionCheckpoint[]): CheckpointGroup[] {
  const groupMap = new Map<string, CheckpointGroup>();

  for (const cp of checkpoints) {
    const existing = groupMap.get(cp.groupKey);
    if (existing) {
      existing.checkpointIds.push(cp.id);
    } else {
      groupMap.set(cp.groupKey, {
        key: cp.groupKey,
        label: cp.groupLabel,
        checkpointIds: [cp.id],
        sequence: cp.sequence,
      });
    }
  }

  return Array.from(groupMap.values()).sort((a, b) => a.sequence - b.sequence);
}

export function buildInspectionRoute(input: GenerateRouteInput): InspectionRoute {
  const at = input.at ?? new Date();
  const shift = input.shift ?? resolveCurrentShift(at);
  const templateId = input.routeTemplateId ?? ROUTE_TEMPLATE_BOILER_HOUSE;
  const template = ROUTE_TEMPLATES[templateId];
  if (!template) throw new Error("Route template not found.");

  const plant = plantService.findById(input.plantId);
  const area = areaService.findById(input.areaId);
  if (!plant || !area) throw new Error("Plant or area not found.");

  const resolved = resolveRouteEquipment(input.plantId, input.areaId, template.order);
  const routeId = generateId("inspection-route");
  const timestamp = nowIso();

  const checkpoints: InspectionCheckpoint[] = resolved.map(({ entry, equipment }) => {
    let missionId: string | null = null;
    let missionItems: InspectionCheckpoint["missionItems"] = [];

    if (equipment) {
      const mission = buildInspectionMission({
        equipmentId: equipment.id,
        shift,
        at,
        userId: input.userId,
        userName: input.userName,
        plantId: input.plantId,
        areaId: input.areaId,
        responsibleRole: "operator",
      });
      productionLogsheetService.persistMission(mission);
      missionId = mission.id;
      missionItems = mission.items;
    }

    const progress = buildCheckpointProgress(missionItems);

    return {
      id: generateId("checkpoint"),
      routeId,
      equipmentId: equipment?.id ?? `route-slot-${entry.key}`,
      equipmentName: equipment?.name ?? entry.label,
      equipmentTag: equipment?.tagNumber ?? entry.key.toUpperCase(),
      areaId: input.areaId,
      areaName: area.name,
      sequence: entry.sequence,
      groupKey: entry.groupKey,
      groupLabel: entry.groupLabel,
      estimatedWalkingMinutes: entry.estimatedWalkingMinutes,
      estimatedInspectionMinutes: equipment
        ? missionItems.reduce((sum, item) => sum + item.estimatedMinutes, 0) ||
          entry.estimatedInspectionMinutes
        : entry.estimatedInspectionMinutes,
      missionId,
      missionItems,
      progress,
      status: equipment ? ("ready" as const) : ("pending" as const),
      completedAt: null,
      skippedReason: null,
    };
  });

  const sequence = checkpoints.map((cp) => cp.id);
  const groups = buildCheckpointGroups(checkpoints);
  const progress = buildRouteProgress(checkpoints, 0);

  const route: InspectionRoute = {
    id: routeId,
    plantId: plant.id,
    plantName: plant.name,
    areaId: area.id,
    areaName: area.name,
    shift,
    shiftLabel: getShiftLabel(shift),
    description: template.description,
    status: "ready",
    checkpointCount: checkpoints.length,
    estimatedDurationMinutes: checkpoints.reduce(
      (sum, cp) => sum + cp.estimatedWalkingMinutes + cp.estimatedInspectionMinutes,
      0
    ),
    checkpoints,
    progress,
    currentCheckpointIndex: 0,
    sequence,
    groups,
    startedAt: null,
    completedAt: null,
    createdAt: timestamp,
    updatedAt: timestamp,
    createdBy: input.userId,
    createdByName: input.userName,
  };

  validateInspectionRouteIntegrity(route);

  return route;
}

export function syncCheckpointFromMission(
  checkpoint: InspectionCheckpoint,
  missionId: string
): InspectionCheckpoint {
  const mission = productionLogsheetService.findMission(missionId);
  if (!mission) return checkpoint;

  return {
    ...checkpoint,
    missionItems: mission.items,
    progress: buildMissionProgress(mission.items),
    status:
      mission.status === "completed"
        ? "completed"
        : mission.status === "in-progress"
          ? "in-progress"
          : checkpoint.status,
    completedAt: mission.completedAt,
  };
}
