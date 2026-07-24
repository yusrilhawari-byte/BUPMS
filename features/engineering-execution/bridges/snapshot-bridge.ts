import { engineeringExecutionService } from "@/features/engineering-execution/services";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";
import { isPipelineEligibleSnapshot } from "@/features/engineering-snapshot/utils";

/** Auto-create and execute when a snapshot is committed. */
export function triggerExecutionFromSnapshot(snapshot: EngineeringSnapshot): void {
  if (!isPipelineEligibleSnapshot(snapshot)) return;

  engineeringExecutionService.createExecution({
    snapshotId: snapshot.id,
    autoExecute: true,
  });
}
