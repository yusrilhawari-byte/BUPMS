import type { DomainEvent } from "@/lib/core/domain/domain-event";
import type { Projection, ProjectionState } from "@/features/platform-runtime/projection-engine/types/projection.types";
import { getReadModelRepository } from "@/features/platform-runtime/read-model/repository/read-model.repository";
import {
  MISSION_CONTROL_OPERATIONS_READ_MODEL_ID,
  type MissionControlOperationsReadModel,
} from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import { runEngineeringPipelineChain } from "@/features/platform-integration/services/engineering-pipeline-chain.service";
import { mapToOperationsReadModel } from "@/features/platform-integration/services/mission-control-operations-mapper.service";
import {
  getMissionControlPipelineOrchestrator,
  refreshMissionControlPipelineOrchestrator,
} from "@/features/platform-integration/services/mission-control-pipeline-orchestrator.service";

/**
 * Projects Mission Control operations read model from platform orchestration.
 */
export class MissionControlOperationsProjection implements Projection {
  readonly name = "mission-control-operations";

  private version = 0;

  private lastAppliedAt: string | null = null;

  private lastEventType: string | null = null;

  private status: ProjectionState["status"] = "idle";

  private readonly readModelRepo = getReadModelRepository();

  bootstrap(): void {
    this.project("bootstrap");
    this.status = "active";
  }

  apply(_event: DomainEvent): void {
    // Operations read model refreshes on bootstrap/refresh — event-driven updates deferred.
  }

  refresh(): MissionControlOperationsReadModel {
    return this.project("refresh");
  }

  getState(): ProjectionState {
    return {
      name: this.name,
      status: this.status,
      lastAppliedAt: this.lastAppliedAt,
      version: this.version,
      lastEventType: this.lastEventType,
    };
  }

  getReadModel(): MissionControlOperationsReadModel {
    const existing = this.readModelRepo.findById(MISSION_CONTROL_OPERATIONS_READ_MODEL_ID);
    if (existing && existing.id === MISSION_CONTROL_OPERATIONS_READ_MODEL_ID) {
      return existing as MissionControlOperationsReadModel;
    }

    return this.project("bootstrap");
  }

  private project(eventType: string): MissionControlOperationsReadModel {
    const pipeline =
      eventType === "refresh"
        ? refreshMissionControlPipelineOrchestrator()
        : getMissionControlPipelineOrchestrator();

    const chain = runEngineeringPipelineChain(pipeline.boilerHealth.overallHealthScore);
    this.version += 1;
    this.lastAppliedAt = new Date().toISOString();
    this.lastEventType = eventType;
    this.status = "active";

    const readModel = mapToOperationsReadModel(pipeline, chain, this.version);

    if (this.readModelRepo.exists(MISSION_CONTROL_OPERATIONS_READ_MODEL_ID)) {
      this.readModelRepo.update(readModel);
    } else {
      this.readModelRepo.create(readModel);
    }

    return readModel;
  }
}

export const missionControlOperationsProjection = new MissionControlOperationsProjection();
