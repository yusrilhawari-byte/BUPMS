import { buildObservation, buildSessionFromObservations } from "@/features/engineering-observation/builders";
import { PIPELINE_ELIGIBLE_STATUS } from "@/features/engineering-observation/constants";
import { getObservationStore } from "@/features/engineering-observation/repositories";
import {
  touchSession,
  updateObservationRuntime,
} from "@/features/engineering-observation/runtime/observation-runtime";
import type {
  CreateObservationInput,
  EngineeringObservation,
  ObservationQuery,
  ObservationSession,
  RejectObservationInput,
  UpdateObservationInput,
} from "@/features/engineering-observation/types";
import {
  buildValidationInputFromObservation,
  formatDisplayValue,
  isImmutableStatus,
  isPipelineEligible,
  nowIso,
  validateObservationValue,
} from "@/features/engineering-observation/utils";
import {
  validateCreateObservation,
  validateRejectObservation,
  validateUpdateObservation,
} from "@/features/engineering-observation/validators";

class EngineeringObservationService {
  private get observations() {
    return getObservationStore().observations;
  }

  private get sessions() {
    return getObservationStore().sessions;
  }

  private persist() {
    getObservationStore().persist();
  }

  createObservation(input: CreateObservationInput): EngineeringObservation {
    const validation = validateCreateObservation(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const observation = buildObservation(input);
    this.observations.create(observation);
    this.syncSession(observation);
    this.persist();
    return observation;
  }

  updateObservation(input: UpdateObservationInput): EngineeringObservation {
    const validation = validateUpdateObservation(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const existing = this.requireObservation(input.id);
    if (isImmutableStatus(existing.status)) {
      throw new Error("Committed observations are immutable.");
    }

    const observedValue = input.observedValue ?? existing.observedValue;
    const evidence = input.evidence ?? existing.evidence;
    const comment = input.comment !== undefined ? input.comment : existing.comment;

    const validationResult = validateObservationValue(
      buildValidationInputFromObservation(existing, { observedValue, evidence })
    );

    const updated: EngineeringObservation = {
      ...existing,
      observedValue,
      displayValue: formatDisplayValue(observedValue, existing.unit),
      evidence,
      comment,
      metadata: { ...existing.metadata, ...input.metadata },
      validationResult,
      status: "draft",
      updatedAt: nowIso(),
    };

    this.observations.update(updated);
    this.syncSession(updated);
    this.persist();
    return updated;
  }

  validateObservation(id: string): EngineeringObservation {
    const observation = this.requireObservation(id);
    if (isImmutableStatus(observation.status)) {
      return observation;
    }

    const validationResult = validateObservationValue(
      buildValidationInputFromObservation(observation)
    );

    const updated: EngineeringObservation = {
      ...observation,
      validationResult,
      status: validationResult.valid ? "validated" : "draft",
      updatedAt: nowIso(),
    };

    this.observations.update(updated);
    this.syncSession(updated);
    this.persist();
    return updated;
  }

  commitObservation(id: string): EngineeringObservation {
    const observation = this.validateObservation(id);

    if (!observation.validationResult.valid) {
      throw new Error(
        observation.validationResult.messages.join("; ") || "Observation failed validation."
      );
    }

    const committed: EngineeringObservation = {
      ...observation,
      status: PIPELINE_ELIGIBLE_STATUS,
      committedAt: nowIso(),
      updatedAt: nowIso(),
    };

    this.observations.update(committed);
    this.syncSession(committed);
    this.persist();
    updateObservationRuntime({ lastCommittedObservationId: committed.id });
    return committed;
  }

  rejectObservation(input: RejectObservationInput): EngineeringObservation {
    const validation = validateRejectObservation(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const observation = this.requireObservation(input.id);
    if (observation.status === "committed") {
      throw new Error("Committed observations cannot be rejected.");
    }

    const rejected: EngineeringObservation = {
      ...observation,
      status: "rejected",
      rejectedAt: nowIso(),
      rejectionReason: input.reason,
      updatedAt: nowIso(),
      metadata: {
        ...observation.metadata,
        rejectedBy: input.rejectedBy,
      },
    };

    this.observations.update(rejected);
    this.syncSession(rejected);
    this.persist();
    return rejected;
  }

  findObservation(id: string): EngineeringObservation | null {
    return this.observations.findById(id);
  }

  listObservations(query: ObservationQuery = {}): EngineeringObservation[] {
    let items = this.observations.findAll();

    if (query.pipelineOnly) {
      items = items.filter(isPipelineEligible);
    }
    if (query.missionId) items = items.filter((o) => o.missionId === query.missionId);
    if (query.checkpointId) items = items.filter((o) => o.checkpointId === query.checkpointId);
    if (query.equipmentId) items = items.filter((o) => o.equipmentId === query.equipmentId);
    if (query.variableId) items = items.filter((o) => o.variableId === query.variableId);
    if (query.observedBy) items = items.filter((o) => o.observedBy === query.observedBy);
    if (query.shift) items = items.filter((o) => o.shift === query.shift);
    if (query.status && query.status !== "all") {
      items = items.filter((o) => o.status === query.status);
    }

    return items.sort(
      (a, b) => new Date(b.observedAt).getTime() - new Date(a.observedAt).getTime()
    );
  }

  listPipelineObservations(query: Omit<ObservationQuery, "pipelineOnly"> = {}): EngineeringObservation[] {
    return this.listObservations({ ...query, pipelineOnly: true });
  }

  getSession(missionId: string, checkpointId?: string | null): ObservationSession | null {
    const sessions = this.sessions
      .findAll()
      .filter((s) => s.missionId === missionId)
      .filter((s) => (checkpointId != null ? s.checkpointId === checkpointId : true));

    return sessions.sort(
      (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
    )[0] ?? null;
  }

  private syncSession(observation: EngineeringObservation): void {
    const related = this.listObservations({
      missionId: observation.missionId,
      checkpointId: observation.checkpointId ?? undefined,
    });

    const session = buildSessionFromObservations(
      observation.missionId,
      observation.checkpointId,
      observation.metadata.routeId || null,
      observation.observedBy,
      observation.observedByName,
      observation.shift,
      related
    );

    const existing = this.sessions.findAll().find(
      (s) => s.missionId === session.missionId && s.checkpointId === session.checkpointId
    );

    if (existing) {
      this.sessions.update({ ...session, id: existing.id, startedAt: existing.startedAt });
      touchSession({ ...session, id: existing.id });
    } else {
      this.sessions.create(session);
      touchSession(session);
    }
  }

  private requireObservation(id: string): EngineeringObservation {
    const observation = this.findObservation(id);
    if (!observation) throw new Error("Observation not found.");
    return observation;
  }
}

export const engineeringObservationService = new EngineeringObservationService();
