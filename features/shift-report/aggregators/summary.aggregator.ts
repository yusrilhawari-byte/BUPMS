import type { ShiftReportBuildInput, ShiftReportSummary } from "@/features/shift-report/types";
import { engineeringSnapshotService } from "@/features/engineering-snapshot/services";

export function aggregateShiftSummary(input: ShiftReportBuildInput): ShiftReportSummary {
  const { route, executionResults } = input;
  const completedCheckpoints = route.checkpoints.filter(
    (cp) => cp.status === "completed" || cp.status === "skipped"
  ).length;
  const equipmentInspected = new Set(
    route.checkpoints
      .filter((cp) => cp.status === "completed")
      .map((cp) => cp.equipmentId)
  ).size;

  let variablesCollected = 0;
  let variablesMissing = 0;

  for (const cp of route.checkpoints) {
    if (!cp.missionId) continue;
    const snapshots = engineeringSnapshotService.listSnapshots({
      missionId: cp.missionId,
      checkpointId: cp.id,
    });
    const snapshot = snapshots.find((s) => s.status === "committed") ?? snapshots[0];
    if (!snapshot) continue;
    variablesCollected += snapshot.engineeringValues.length;
    variablesMissing += snapshot.validationSummary.missingVariables.length;
  }

  const successfulExecutions = executionResults.filter(
    (r) => r.summary?.headline || r.performanceReport
  ).length;
  const pipelineSuccessRate =
    executionResults.length > 0
      ? Math.round((successfulExecutions / executionResults.length) * 100)
      : 0;

  const totalCheckpoints = route.checkpoints.length;
  const inspectionCoveragePercent =
    totalCheckpoints > 0 ? Math.round((completedCheckpoints / totalCheckpoints) * 100) : 0;

  return {
    equipmentInspected,
    completedCheckpoints,
    inspectionCoveragePercent,
    variablesCollected,
    variablesMissing,
    engineeringExecutions: executionResults.length,
    pipelineSuccessRate,
  };
}
