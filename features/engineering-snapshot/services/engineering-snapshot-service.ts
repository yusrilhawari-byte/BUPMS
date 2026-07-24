import { triggerExecutionFromSnapshot } from "@/features/engineering-execution/bridges/snapshot-bridge";
import { buildSnapshot } from "@/features/engineering-snapshot/builders";
import { PIPELINE_ELIGIBLE_SNAPSHOT_STATUS } from "@/features/engineering-snapshot/constants";
import { getSnapshotStore } from "@/features/engineering-snapshot/repositories";
import {
  touchSnapshot,
  updateSnapshotRuntime,
} from "@/features/engineering-snapshot/runtime/snapshot-runtime";
import type {
  CompleteSnapshotInput,
  CreateSnapshotInput,
  EngineeringSnapshot,
  SnapshotQuery,
} from "@/features/engineering-snapshot/types";
import {
  isImmutableSnapshot,
  isPipelineEligibleSnapshot,
  nowIso,
  observationToEngineeringValue,
  validateSnapshotRecord,
} from "@/features/engineering-snapshot/utils";
import { validateCompleteSnapshot, validateCreateSnapshot } from "@/features/engineering-snapshot/validators";
import { engineeringObservationService } from "@/features/engineering-observation/services";

class EngineeringSnapshotService {
  private get repository() {
    return getSnapshotStore().snapshots;
  }

  private persist() {
    getSnapshotStore().persist();
  }

  createSnapshot(input: CreateSnapshotInput): EngineeringSnapshot {
    const validation = validateCreateSnapshot(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const existing = this.findActiveSnapshot(input.missionId, input.checkpointId ?? null);
    if (existing) return existing;

    const snapshot = buildSnapshot(input);
    this.repository.create(snapshot);
    this.persist();
    touchSnapshot(snapshot);
    return snapshot;
  }

  appendObservation(snapshotId: string, observationId: string): EngineeringSnapshot {
    const snapshot = this.requireSnapshot(snapshotId);
    if (isImmutableSnapshot(snapshot)) {
      throw new Error("Cannot append to immutable snapshot.");
    }

    const observation = engineeringObservationService.findObservation(observationId);
    if (!observation || observation.status !== "committed") {
      throw new Error("Only committed observations may be appended.");
    }

    if (snapshot.observationIds.includes(observationId)) {
      return snapshot;
    }

    const value = observationToEngineeringValue(observation);
    const engineeringValues = [...snapshot.engineeringValues, value];
    const observationIds = [...snapshot.observationIds, observationId];
    const engineeringVariables = engineeringValues.map((v) => v.variableCode);

    const updated: EngineeringSnapshot = {
      ...snapshot,
      observationCount: observationIds.length,
      observationIds,
      engineeringVariables,
      engineeringValues,
      status: snapshot.status === "draft" ? "building" : snapshot.status,
      operatorId: observation.observedBy,
      operatorName: observation.observedByName,
      updatedAt: nowIso(),
    };

    this.repository.update(updated);
    this.persist();
    touchSnapshot(updated);
    return updated;
  }

  removeObservation(snapshotId: string, observationId: string): EngineeringSnapshot {
    const snapshot = this.requireSnapshot(snapshotId);
    if (isImmutableSnapshot(snapshot)) {
      throw new Error("Cannot modify immutable snapshot.");
    }

    const engineeringValues = snapshot.engineeringValues.filter(
      (v) => v.observationId !== observationId
    );
    const observationIds = snapshot.observationIds.filter((id) => id !== observationId);

    const updated: EngineeringSnapshot = {
      ...snapshot,
      observationCount: observationIds.length,
      observationIds,
      engineeringVariables: engineeringValues.map((v) => v.variableCode),
      engineeringValues,
      updatedAt: nowIso(),
    };

    this.repository.update(updated);
    this.persist();
    return updated;
  }

  completeSnapshot(input: CompleteSnapshotInput): EngineeringSnapshot {
    const validation = validateCompleteSnapshot(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const snapshot = this.findActiveSnapshot(input.missionId, input.checkpointId);
    if (!snapshot) {
      throw new Error("No active snapshot found for this checkpoint.");
    }

    const updated: EngineeringSnapshot = {
      ...snapshot,
      status: "completed",
      completedAt: nowIso(),
      updatedAt: nowIso(),
    };

    this.repository.update(updated);
    this.persist();

    const validated = this.validateSnapshot(updated.id);
    if (input.autoCommit !== false && validated.validationSummary.valid) {
      return this.commitSnapshot(validated.id);
    }
    return validated;
  }

  validateSnapshot(id: string): EngineeringSnapshot {
    const snapshot = this.requireSnapshot(id);

    if (snapshot.status !== "completed" && snapshot.status !== "validated") {
      if (snapshot.status === "building" || snapshot.status === "draft") {
        throw new Error("Snapshot must be completed before validation.");
      }
      if (isImmutableSnapshot(snapshot)) {
        return snapshot;
      }
    }

    const validationSummary = validateSnapshotRecord(snapshot);
    const updated: EngineeringSnapshot = {
      ...snapshot,
      validationSummary,
      status: validationSummary.valid ? "validated" : snapshot.status === "completed" ? "completed" : snapshot.status,
      updatedAt: nowIso(),
    };

    if (validationSummary.valid && snapshot.status === "completed") {
      updated.status = "validated";
    }

    this.repository.update(updated);
    this.persist();
    return updated;
  }

  commitSnapshot(id: string): EngineeringSnapshot {
    const snapshot = this.validateSnapshot(id);

    if (snapshot.status !== "validated" && snapshot.status !== "completed") {
      throw new Error("Only validated snapshots may be committed.");
    }

    if (!snapshot.validationSummary.valid) {
      throw new Error(snapshot.validationSummary.messages.join("; ") || "Snapshot validation failed.");
    }

    const committed: EngineeringSnapshot = {
      ...snapshot,
      status: PIPELINE_ELIGIBLE_SNAPSHOT_STATUS,
      committedAt: nowIso(),
      updatedAt: nowIso(),
    };

    this.repository.update(committed);
    this.persist();
    updateSnapshotRuntime({ lastCommittedSnapshotId: committed.id, activeSnapshotId: committed.id });
    triggerExecutionFromSnapshot(committed);
    return committed;
  }

  archiveSnapshot(id: string): EngineeringSnapshot {
    const snapshot = this.requireSnapshot(id);
    const archived: EngineeringSnapshot = {
      ...snapshot,
      status: "archived",
      updatedAt: nowIso(),
    };
    this.repository.update(archived);
    this.persist();
    return archived;
  }

  findSnapshot(id: string): EngineeringSnapshot | null {
    return this.repository.findById(id);
  }

  listSnapshots(query: SnapshotQuery = {}): EngineeringSnapshot[] {
    let items = this.repository.findAll();

    if (query.pipelineOnly) {
      items = items.filter(isPipelineEligibleSnapshot);
    }
    if (query.missionId) items = items.filter((s) => s.missionId === query.missionId);
    if (query.checkpointId) items = items.filter((s) => s.checkpointId === query.checkpointId);
    if (query.routeId) items = items.filter((s) => s.routeId === query.routeId);
    if (query.equipmentId) items = items.filter((s) => s.equipmentId === query.equipmentId);
    if (query.operatorId) items = items.filter((s) => s.operatorId === query.operatorId);
    if (query.shift) items = items.filter((s) => s.shift === query.shift);
    if (query.status && query.status !== "all") {
      items = items.filter((s) => s.status === query.status);
    }

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  listPipelineSnapshots(query: Omit<SnapshotQuery, "pipelineOnly"> = {}): EngineeringSnapshot[] {
    return this.listSnapshots({ ...query, pipelineOnly: true });
  }

  findActiveSnapshot(missionId: string, checkpointId: string | null): EngineeringSnapshot | null {
    const candidates = this.listSnapshots({ missionId }).filter((s) =>
      checkpointId === null ? s.checkpointId === null : s.checkpointId === checkpointId
    );

    return (
      candidates.find(
        (s) =>
          s.status === "draft" ||
          s.status === "building" ||
          s.status === "completed" ||
          s.status === "validated"
      ) ?? null
    );
  }

  private requireSnapshot(id: string): EngineeringSnapshot {
    const snapshot = this.findSnapshot(id);
    if (!snapshot) throw new Error("Snapshot not found.");
    return snapshot;
  }
}

export const engineeringSnapshotService = new EngineeringSnapshotService();
