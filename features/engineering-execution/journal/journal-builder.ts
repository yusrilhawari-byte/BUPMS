import { PIPELINE_VERSION } from "@/features/engineering-execution/constants";
import { createEmptyExecutionResult } from "@/features/engineering-execution/adapters/adapter-registry";
import { buildInitialStageRuns } from "@/features/engineering-execution/pipeline/pipeline-builder";
import type {
  EngineeringContext,
  EngineeringExecution,
  ExecutionJournal,
} from "@/features/engineering-execution/types";
import { nowIso } from "@/features/engineering-execution/utils";
import { generateId } from "@/lib/core/utils/id";

export function buildExecutionJournal(
  executionId: string,
  snapshotId: string,
  context: EngineeringContext
): ExecutionJournal {
  const start = nowIso();
  return {
    executionId,
    snapshotId,
    pipelineVersion: PIPELINE_VERSION,
    executionStart: start,
    executionEnd: null,
    durationMs: 0,
    executedStages: [],
    skippedStages: [],
    success: false,
    warnings: [],
    errors: [],
    stageRuns: buildInitialStageRuns(),
    immutable: false,
  };
}

export function buildExecution(
  snapshotId: string,
  context: EngineeringContext
): EngineeringExecution {
  const id = generateId("execution");
  const timestamp = nowIso();

  return {
    id,
    snapshotId,
    status: "pending",
    pipelineVersion: PIPELINE_VERSION,
    context,
    journal: buildExecutionJournal(id, snapshotId, context),
    result: createEmptyExecutionResult(id, snapshotId),
    currentStageIndex: 0,
    pausedAt: null,
    createdAt: timestamp,
    updatedAt: timestamp,
    startedAt: null,
    completedAt: null,
  };
}

export function sealJournal(journal: ExecutionJournal): ExecutionJournal {
  return { ...journal, immutable: true };
}
