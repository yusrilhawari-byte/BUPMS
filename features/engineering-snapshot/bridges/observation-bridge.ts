import { engineeringSnapshotService } from "@/features/engineering-snapshot/services";
import type { EngineeringObservation } from "@/features/engineering-observation/types";

/** Auto-create snapshot on first committed observation; append thereafter. */
export function recordCommittedObservationInSnapshot(
  observation: EngineeringObservation
): void {
  if (observation.status !== "committed") return;

  let snapshot = engineeringSnapshotService.findActiveSnapshot(
    observation.missionId,
    observation.checkpointId
  );

  if (!snapshot) {
    snapshot = engineeringSnapshotService.createSnapshot({
      missionId: observation.missionId,
      routeId: observation.metadata.routeId || null,
      checkpointId: observation.checkpointId,
      equipmentId: observation.equipmentId,
      shift: observation.shift,
      operatorId: observation.observedBy,
      operatorName: observation.observedByName,
      metadata: {
        source: "observation-commit",
      },
    });
  }

  engineeringSnapshotService.appendObservation(snapshot.id, observation.id);
}

export type FinalizeSnapshotInput = {
  missionId: string;
  checkpointId: string;
  autoCommit?: boolean;
};

/** Called when operator completes a checkpoint. */
export function finalizeSnapshotForCheckpoint(input: FinalizeSnapshotInput): void {
  const snapshot = engineeringSnapshotService.findActiveSnapshot(
    input.missionId,
    input.checkpointId
  );
  if (!snapshot || snapshot.observationCount === 0) return;

  engineeringSnapshotService.completeSnapshot({
    missionId: input.missionId,
    checkpointId: input.checkpointId,
    autoCommit: input.autoCommit ?? true,
  });
}
