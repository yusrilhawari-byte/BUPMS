import { PIPELINE_STAGES } from "@/features/engineering-execution/constants";
import { engineeringExecutionService } from "@/features/engineering-execution/services";
import type { PipelineStageValidation, SystemDataSnapshot } from "@/features/system-validation/types";
import { elapsedMs } from "@/features/system-validation/utils";

export function validatePipelineStages(
  data: SystemDataSnapshot
): { results: PipelineStageValidation[]; moduleResult: import("@/features/system-validation/types").ModuleValidation } {
  const start = Date.now();
  const results: PipelineStageValidation[] = [];

  let referenceExecutionId = data.latestExecutionId;
  let stageRuns =
    referenceExecutionId != null
      ? engineeringExecutionService.getExecutionTimeline(referenceExecutionId)
      : [];

  if (stageRuns.length === 0 && data.executionCount > 0) {
    const anyExecution = engineeringExecutionService.listExecutions()[0];
    if (anyExecution) {
      referenceExecutionId = anyExecution.id;
      stageRuns = engineeringExecutionService.getExecutionTimeline(anyExecution.id);
    }
  }

  const stageRunMap = new Map(stageRuns.map((run) => [run.stageId, run]));

  for (const stage of PIPELINE_STAGES) {
    const run = stageRunMap.get(stage.id);
    const executed = run != null && run.status !== "pending";
    const success = run?.status === "completed";

    results.push({
      stage: stage.label,
      status: !executed ? "warn" : success ? "pass" : "fail",
      duration: run?.durationMs ?? 0,
      executed,
      success,
      warning: !executed
        ? data.executionCount === 0
          ? "No execution data — stage catalog verified only"
          : `Stage ${stage.label} not executed`
        : success
          ? null
          : `Stage ${stage.label} did not complete successfully`,
    });
  }

  const executedCount = results.filter((r) => r.executed).length;
  const successCount = results.filter((r) => r.success).length;
  const catalogScore = 100;
  const runtimeScore =
    data.executionCount === 0
      ? 50
      : Math.round((successCount / PIPELINE_STAGES.length) * 100);
  const score = data.executionCount === 0 ? catalogScore : runtimeScore;

  const warnings: string[] = [];
  const errors: string[] = [];

  if (data.executionCount === 0) {
    warnings.push("Pipeline stage catalog verified (21 stages). No runtime execution data.");
  } else if (executedCount < PIPELINE_STAGES.length) {
    warnings.push(`${PIPELINE_STAGES.length - executedCount} pipeline stages not executed.`);
  }
  if (successCount < PIPELINE_STAGES.length && data.executionCount > 0) {
    errors.push(`${PIPELINE_STAGES.length - successCount} pipeline stages failed or incomplete.`);
  }

  const moduleResult = {
    moduleName: "Pipeline",
    status: (errors.length > 0 ? "fail" : score < 100 ? "warn" : "pass") as "pass" | "warn" | "fail",
    score,
    duration: elapsedMs(start),
    warnings,
    errors,
    recommendation:
      data.executionCount === 0
        ? "Commit a snapshot to trigger the 21-stage engineering pipeline."
        : successCount < PIPELINE_STAGES.length
          ? "Review failed pipeline stages in the execution journal."
          : null,
  };

  return { results, moduleResult };
}
