import {
  createEmptyExecutionResult,
  executeAdapter,
  mergeExecutionResults,
} from "@/features/engineering-execution/adapters/adapter-registry";
import { buildExecutionSummary } from "@/features/engineering-execution/adapters/shared/snapshot-transform";
import type { AdapterContext } from "@/features/engineering-execution/adapters/shared/adapter-types";
import { sealJournal } from "@/features/engineering-execution/journal/journal-builder";
import type { EngineeringExecution, PipelineStageId } from "@/features/engineering-execution/types";
import { durationMs, nowIso } from "@/features/engineering-execution/utils";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";

export type OrchestratorResult = {
  execution: EngineeringExecution;
  missionControlRefreshToken: string;
};

export type OrchestratorOptions = {
  snapshot: EngineeringSnapshot;
  fromStageIndex?: number;
  singleStage?: PipelineStageId;
};

function buildAdapterContext(
  execution: EngineeringExecution,
  snapshot: EngineeringSnapshot
): AdapterContext {
  return {
    executionId: execution.id,
    pipelineVersion: execution.pipelineVersion,
    timestamp: execution.context.timestamp,
    snapshot,
    context: execution.context,
    metadata: {
      ...execution.context.snapshotMetadata,
      missionId: execution.context.missionId,
      equipmentId: execution.context.equipmentId,
    },
    priorResults: execution.result,
  };
}

export function runPipelineOrchestrator(
  execution: EngineeringExecution,
  options: OrchestratorOptions
): OrchestratorResult {
  const { snapshot, fromStageIndex = 0, singleStage } = options;
  const startTime = execution.startedAt ?? nowIso();
  let journal = { ...execution.journal, executionStart: startTime };
  const warnings: string[] = [...journal.warnings];
  const errors: string[] = [...journal.errors];
  const executedStages: PipelineStageId[] = [...journal.executedStages];
  const skippedStages: PipelineStageId[] = [...journal.skippedStages];
  let stageRuns = [...journal.stageRuns];
  let currentStageIndex = fromStageIndex;
  let failed = false;
  let pipelineResults = execution.result ?? createEmptyExecutionResult(execution.id, execution.snapshotId);

  const endIndex = singleStage
    ? stageRuns.findIndex((s) => s.stageId === singleStage) + 1
    : stageRuns.length;
  const startIndex = singleStage
    ? stageRuns.findIndex((s) => s.stageId === singleStage)
    : fromStageIndex;

  for (let i = Math.max(startIndex, fromStageIndex); i < endIndex; i++) {
    const stage = stageRuns[i];
    const stageStart = nowIso();

    stageRuns[i] = {
      ...stage,
      status: "running",
      startedAt: stageStart,
      warnings: [],
      errors: [],
      confidence: null,
    };

    const adapterResult = executeAdapter(
      stage.stageId,
      buildAdapterContext({ ...execution, result: pipelineResults }, snapshot)
    );
    const stageEnd = nowIso();

    pipelineResults = mergeExecutionResults(pipelineResults, adapterResult.updatedResults);
    warnings.push(...adapterResult.warnings);
    errors.push(...adapterResult.errors);

    if (adapterResult.skipped) {
      skippedStages.push(stage.stageId);
      stageRuns[i] = {
        ...stageRuns[i],
        status: "skipped",
        completedAt: stageEnd,
        durationMs: adapterResult.durationMs || durationMs(stageStart, stageEnd),
        message: adapterResult.message,
        confidence: adapterResult.confidence,
        warnings: adapterResult.warnings,
        errors: adapterResult.errors,
      };
    } else if (adapterResult.success) {
      executedStages.push(stage.stageId);
      stageRuns[i] = {
        ...stageRuns[i],
        status: "completed",
        completedAt: stageEnd,
        durationMs: adapterResult.durationMs || durationMs(stageStart, stageEnd),
        message: adapterResult.message,
        confidence: adapterResult.confidence,
        warnings: adapterResult.warnings,
        errors: adapterResult.errors,
      };
    } else if (adapterResult.continueWithWarning) {
      executedStages.push(stage.stageId);
      warnings.push(...adapterResult.errors);
      stageRuns[i] = {
        ...stageRuns[i],
        status: "completed",
        completedAt: stageEnd,
        durationMs: adapterResult.durationMs || durationMs(stageStart, stageEnd),
        message: adapterResult.message ?? "Completed with warning.",
        confidence: adapterResult.confidence,
        warnings: [...adapterResult.warnings, ...adapterResult.errors],
        errors: [],
      };
    } else {
      failed = true;
      stageRuns[i] = {
        ...stageRuns[i],
        status: "failed",
        completedAt: stageEnd,
        durationMs: adapterResult.durationMs || durationMs(stageStart, stageEnd),
        message: adapterResult.message ?? adapterResult.errors[0] ?? "Failed",
        confidence: adapterResult.confidence,
        warnings: adapterResult.warnings,
        errors: adapterResult.errors,
      };
      currentStageIndex = i;
      if (adapterResult.stopPipeline) break;
    }

    currentStageIndex = i + 1;
    if (singleStage) break;
  }

  const endTime = nowIso();
  const pipelineComplete = !singleStage && !failed && currentStageIndex >= stageRuns.length;
  pipelineResults = mergeExecutionResults(pipelineResults, {
    summary: pipelineComplete
      ? buildExecutionSummary(pipelineResults, {
          ...journal,
          executedStages,
          skippedStages,
          stageRuns,
        })
      : pipelineResults.summary,
  });

  const success = !failed && (singleStage ? true : currentStageIndex >= stageRuns.length);
  const status = failed
    ? "failed"
    : warnings.length > 0
      ? "completed-with-warning"
      : "completed";

  journal = sealJournal({
    ...journal,
    executionEnd: pipelineComplete || failed || singleStage ? endTime : journal.executionEnd,
    durationMs: durationMs(startTime, endTime),
    executedStages,
    skippedStages,
    success: pipelineComplete || (singleStage ? !failed : false),
    warnings,
    errors,
    stageRuns,
    immutable: pipelineComplete || failed,
  });

  const updated: EngineeringExecution = {
    ...execution,
    status: failed ? "failed" : singleStage ? execution.status : (status as EngineeringExecution["status"]),
    journal,
    result: pipelineResults,
    currentStageIndex,
    pausedAt: null,
    updatedAt: endTime,
    completedAt: pipelineComplete || failed ? endTime : execution.completedAt,
  };

  return {
    execution: updated,
    missionControlRefreshToken: `mc-refresh-${updated.id}-${Date.now()}`,
  };
}

export function runPipelineFromPause(
  execution: EngineeringExecution,
  snapshot: EngineeringSnapshot
): OrchestratorResult {
  return runPipelineOrchestrator(execution, { snapshot, fromStageIndex: execution.currentStageIndex });
}
