import { recordObservationFromSubmission } from "@/features/production-logsheet/bridges/observation-bridge";
import { processGasTotalizerSubmission } from "@/features/production-logsheet/bridges/gas-measurement-bridge";
import { SEED_IDS } from "@/features/master-data/repositories/master-data-seed";
import {
  buildInspectionMission,
  refreshMissionProgress,
} from "@/features/production-logsheet/builders";
import { getLogsheetStore } from "@/features/production-logsheet/repositories";
import { updateLogsheetRuntime } from "@/features/production-logsheet/runtime/logsheet-runtime";
import type {
  GenerateMissionInput,
  InspectionMission,
  InspectionValueInput,
  MissionActivationResult,
  MissionQuery,
  MissionProgress,
  SkipItemInput,
} from "@/features/production-logsheet/types";
import { nowIso } from "@/features/production-logsheet/utils";
import { validateInspectionValue as validateValueInput, validateSkipItem } from "@/features/production-logsheet/validators";
import { validateInspectionValue } from "@/features/production-logsheet/utils/validation";

class ProductionLogsheetService {
  private get repository() {
    return getLogsheetStore().missions;
  }

  private persist() {
    getLogsheetStore().persist();
  }

  generateMission(input: GenerateMissionInput): InspectionMission {
    const mission = buildInspectionMission(input);
    return this.persistMission(mission);
  }

  persistMission(mission: InspectionMission): InspectionMission {
    const existing = this.repository.findById(mission.id);
    if (existing) {
      this.repository.update(mission);
    } else {
      this.repository.create(mission);
    }
    this.persist();
    updateLogsheetRuntime({
      currentUserId: mission.createdBy,
      currentUserName: mission.createdByName,
      currentEquipmentId: mission.equipmentId,
      currentMissionId: mission.id,
    });
    return mission;
  }

  findMission(id: string): InspectionMission | null {
    return this.repository.findById(id);
  }

  listMissions(query: MissionQuery = {}): InspectionMission[] {
    let missions = this.repository.findAll();

    if (query.equipmentId) {
      missions = missions.filter((m) => m.equipmentId === query.equipmentId);
    }
    if (query.shift) {
      missions = missions.filter((m) => m.shift === query.shift);
    }
    if (query.status && query.status !== "all") {
      missions = missions.filter((m) => m.status === query.status);
    }
    if (query.plantId) {
      missions = missions.filter((m) => m.plantId === query.plantId);
    }
    if (query.areaId) {
      missions = missions.filter((m) => m.areaId === query.areaId);
    }
    if (query.userId) {
      missions = missions.filter((m) => m.createdBy === query.userId);
    }

    return missions.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  findActiveMission(equipmentId: string, userId?: string): InspectionMission | null {
    const missions = this.listMissions({
      equipmentId,
      userId,
      status: "in-progress",
    });
    if (missions.length > 0) return missions[0];

    const paused = this.listMissions({ equipmentId, userId, status: "pending" });
    return paused.find((m) => m.pausedAt !== null) ?? null;
  }

  startMission(id: string): InspectionMission {
    const mission = this.requireMission(id);
    if (mission.status === "completed" || mission.status === "cancelled") {
      throw new Error("Mission cannot be started.");
    }

    const updated = refreshMissionProgress({
      ...mission,
      status: "in-progress",
      startedAt: mission.startedAt ?? nowIso(),
      pausedAt: null,
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();
    updateLogsheetRuntime({
      currentEquipmentId: updated.equipmentId,
      currentMissionId: updated.id,
      currentMissionAccessMode: "editable",
    });
    return updated;
  }

  /** Attach an active mission for navigation — no lifecycle or store mutation. */
  loadMission(id: string): InspectionMission {
    const mission = this.requireMission(id);
    if (mission.status === "cancelled") {
      throw new Error("Mission is cancelled.");
    }

    updateLogsheetRuntime({
      currentEquipmentId: mission.equipmentId,
      currentMissionId: mission.id,
      currentMissionAccessMode: "editable",
    });
    return mission;
  }

  /** Attach a completed mission for read-only navigation — no lifecycle mutation. */
  loadMissionReadOnly(id: string): InspectionMission {
    const mission = this.requireMission(id);

    updateLogsheetRuntime({
      currentEquipmentId: mission.equipmentId,
      currentMissionId: mission.id,
      currentMissionAccessMode: "read-only",
    });
    return mission;
  }

  /**
   * Route navigation router — delegates lifecycle changes to startMission() only when pending.
   * Never restarts or reopens completed missions.
   */
  activateCheckpointMission(missionId: string): MissionActivationResult {
    const mission = this.requireMission(missionId);

    switch (mission.status) {
      case "pending": {
        const started = this.startMission(missionId);
        return { mission: started, accessMode: "editable" };
      }
      case "in-progress":
      case "overdue":
        return { mission: this.loadMission(missionId), accessMode: "editable" };
      case "completed":
      case "skipped":
        return { mission: this.loadMissionReadOnly(missionId), accessMode: "read-only" };
      case "cancelled":
        throw new Error("Mission is cancelled.");
      default:
        throw new Error("Mission cannot be activated.");
    }
  }

  resumeMission(id: string): InspectionMission {
    const mission = this.requireMission(id);
    if (mission.status !== "pending" && mission.status !== "overdue") {
      throw new Error("Only pending or overdue missions can be resumed.");
    }
    return this.startMission(id);
  }

  pauseMission(id: string): InspectionMission {
    const mission = this.requireMission(id);
    if (mission.status !== "in-progress") {
      throw new Error("Only in-progress missions can be paused.");
    }

    const updated = {
      ...mission,
      status: "pending" as const,
      pausedAt: nowIso(),
      updatedAt: nowIso(),
    };

    this.repository.update(updated);
    this.persist();
    return updated;
  }

  completeMission(id: string): InspectionMission {
    const mission = this.requireMission(id);
    const pendingRequired = mission.items.filter(
      (item) => item.required && item.status === "pending"
    );
    if (pendingRequired.length > 0) {
      throw new Error(
        `${pendingRequired.length} required item(s) still pending.`
      );
    }

    const updated = refreshMissionProgress({
      ...mission,
      status: "completed",
      completedAt: nowIso(),
      pausedAt: null,
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();
    return updated;
  }

  submitItemValue(input: InspectionValueInput): InspectionMission {
    const validation = validateValueInput(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const mission = this.requireMission(input.missionId);
    const itemIndex = mission.items.findIndex((item) => item.id === input.itemId);
    if (itemIndex < 0) throw new Error("Inspection item not found.");

    const item = mission.items[itemIndex];
    const valueCheck = validateInspectionValue(item, input.value);
    if (!valueCheck.valid && valueCheck.severity === "error") {
      throw new Error(valueCheck.message);
    }

    const items = [...mission.items];
    let validationMessage =
      !valueCheck.valid && valueCheck.severity !== "error"
        ? valueCheck.message
        : null;

    if (input.observationContext) {
      const gasWarnings = processGasTotalizerSubmission(
        items[itemIndex],
        input.value as number,
        {
          missionId: input.missionId,
          checkpointId: input.observationContext.checkpointId,
          routeId: input.observationContext.routeId,
          equipmentId: input.observationContext.equipmentId,
          shift: input.observationContext.shift,
          userId: input.userId,
          userName: input.userName,
        },
        mission.plantId ?? SEED_IDS.plantA,
        mission
      );
      if (gasWarnings.length > 0) {
        validationMessage = [validationMessage, ...gasWarnings].filter(Boolean).join(" ");
      }
    }

    items[itemIndex] = {
      ...item,
      currentValue: input.value,
      status: "completed",
      completedAt: nowIso(),
      completedBy: input.userName,
      validationMessage,
    };

    const updated = refreshMissionProgress({
      ...mission,
      items,
      status: mission.status === "pending" ? "in-progress" : mission.status,
      startedAt: mission.startedAt ?? nowIso(),
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();

    if (input.observationContext) {
      recordObservationFromSubmission(items[itemIndex], input.value, {
        missionId: input.missionId,
        checkpointId: input.observationContext.checkpointId,
        routeId: input.observationContext.routeId,
        equipmentId: input.observationContext.equipmentId,
        shift: input.observationContext.shift,
        userId: input.userId,
        userName: input.userName,
        comment: input.observationContext.comment,
      });
    }

    return updated;
  }

  skipItem(input: SkipItemInput): InspectionMission {
    const validation = validateSkipItem(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const mission = this.requireMission(input.missionId);
    const itemIndex = mission.items.findIndex((item) => item.id === input.itemId);
    if (itemIndex < 0) throw new Error("Inspection item not found.");

    const item = mission.items[itemIndex];
    if (item.required) {
      throw new Error("Required items cannot be skipped.");
    }

    const items = [...mission.items];
    items[itemIndex] = {
      ...item,
      status: "skipped",
      skipReason: input.reason,
      completedAt: nowIso(),
      completedBy: input.userName,
    };

    const updated = refreshMissionProgress({
      ...mission,
      items,
      updatedAt: nowIso(),
    });

    this.repository.update(updated);
    this.persist();
    return updated;
  }

  getMissionProgress(id: string): MissionProgress {
    const mission = this.requireMission(id);
    return mission.progress;
  }

  private requireMission(id: string): InspectionMission {
    const mission = this.findMission(id);
    if (!mission) throw new Error("Mission not found.");
    return mission;
  }
}

export const productionLogsheetService = new ProductionLogsheetService();
