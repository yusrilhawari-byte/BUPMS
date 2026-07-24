import { missionControlOperationsProjection } from "@/features/platform-runtime/projection-engine/projections/mission-control-operations.projection";
import type { MissionControlOperationsReadModel } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

const EMPTY_OPERATIONS: MissionControlOperationsReadModel | null = null;

/**
 * Reads Mission Control operations from the platform read model.
 */
export function getMissionControlOperations(): MissionControlOperationsReadModel {
  return missionControlOperationsProjection.getReadModel();
}

/** Refreshes operations read model and returns updated snapshot. */
export function refreshMissionControlOperations(): MissionControlOperationsReadModel {
  return missionControlOperationsProjection.refresh();
}

export { EMPTY_OPERATIONS };
