import type { InspectionRoute } from "@/features/production-logsheet/types/route";
import type { ShiftReportBuildInput } from "@/features/shift-report/types";
import { engineeringExecutionService } from "@/features/engineering-execution/services";
import { engineeringSnapshotService } from "@/features/engineering-snapshot/services";
import { operatorAnalysisService } from "@/features/operator-analysis/services";

/** Collect execution results and analysis reports for a completed route. */
export function collectShiftReportInput(route: InspectionRoute): ShiftReportBuildInput | null {
  if (route.status !== "completed" || !route.completedAt) return null;

  const executionResults = [];
  const analysisReports = [];

  for (const checkpoint of route.checkpoints) {
    if (checkpoint.status !== "completed" || !checkpoint.missionId) continue;

    const snapshots = engineeringSnapshotService.listPipelineSnapshots({
      missionId: checkpoint.missionId,
      checkpointId: checkpoint.id,
    });
    const snapshot = snapshots[0];
    if (!snapshot) continue;

    const execution = engineeringExecutionService.findExecutionBySnapshot(snapshot.id);
    if (!execution) continue;

    const result = engineeringExecutionService.getExecutionResult(execution.id);
    executionResults.push(result);

    const analysis = operatorAnalysisService.buildAnalysis({
      result,
      pipelineVersion: execution.pipelineVersion,
      pipelineDurationMs: execution.journal.durationMs,
      executionSuccess: execution.journal.success,
    });
    analysisReports.push(analysis);
  }

  if (executionResults.length === 0) return null;

  return {
    route: {
      id: route.id,
      plantId: route.plantId,
      plantName: route.plantName,
      areaId: route.areaId,
      areaName: route.areaName,
      shift: route.shift,
      shiftLabel: route.shiftLabel,
      startedAt: route.startedAt,
      completedAt: route.completedAt,
      createdBy: route.createdBy,
      createdByName: route.createdByName,
      checkpoints: route.checkpoints.map((cp) => ({
        id: cp.id,
        equipmentId: cp.equipmentId,
        equipmentName: cp.equipmentName,
        missionId: cp.missionId,
        status: cp.status,
        completedAt: cp.completedAt,
      })),
    },
    executionResults,
    analysisReports,
  };
}
