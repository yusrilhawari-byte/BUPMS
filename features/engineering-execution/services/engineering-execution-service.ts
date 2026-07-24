import { createEmptyExecutionResult } from "@/features/engineering-execution/adapters/adapter-registry";
import { buildExecution } from "@/features/engineering-execution/builders";
import {
  resolveEngineeringContext,
  validateExecutionContext,
} from "@/features/engineering-execution/context/context-resolver";
import { buildInitialStageRuns } from "@/features/engineering-execution/pipeline/pipeline-builder";
import { getExecutionStore } from "@/features/engineering-execution/repositories";
import {
  notifyMissionControlRefresh,
  updateExecutionRuntime,
} from "@/features/engineering-execution/runtime/execution-runtime";
import {
  runPipelineFromPause,
  runPipelineOrchestrator,
} from "@/features/engineering-execution/orchestrator/execution-orchestrator";
import type {
  CreateExecutionInput,
  EngineeringExecution,
  EngineeringExecutionResult,
  ExecutionJournal,
  ExecutionQuery,
  PipelineStageId,
  PipelineStageRun,
} from "@/features/engineering-execution/types";
import { nowIso } from "@/features/engineering-execution/utils";
import { validateCreateExecution } from "@/features/engineering-execution/validators";
import { engineeringSnapshotService } from "@/features/engineering-snapshot/services";
import { isPipelineEligibleSnapshot } from "@/features/engineering-snapshot/utils";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";

class EngineeringExecutionService {
  private get repository() {
    return getExecutionStore().executions;
  }

  private persist() {
    getExecutionStore().persist();
  }

  createExecution(input: CreateExecutionInput): EngineeringExecution {
    const validation = validateCreateExecution(input);
    if (!validation.success) {
      throw new Error(Object.values(validation.errors).join("; "));
    }

    const snapshot = engineeringSnapshotService.findSnapshot(input.snapshotId);
    if (!snapshot || !isPipelineEligibleSnapshot(snapshot)) {
      throw new Error("Only committed snapshots may create executions.");
    }

    const existing = this.findExecutionBySnapshot(input.snapshotId);
    if (existing && existing.status !== "failed" && existing.status !== "cancelled") {
      return existing;
    }

    const context = resolveEngineeringContext(snapshot);
    const contextErrors = validateExecutionContext(context);
    if (contextErrors.length > 0) {
      throw new Error(contextErrors.join("; "));
    }

    const execution = buildExecution(input.snapshotId, context);
    this.repository.create(execution);
    this.persist();
    updateExecutionRuntime({ activeExecutionId: execution.id });

    if (input.autoExecute !== false) {
      return this.executePipeline(execution.id);
    }
    return execution;
  }

  execute(executionId: string): EngineeringExecution {
    return this.executePipeline(executionId);
  }

  executePipeline(executionId: string): EngineeringExecution {
    const execution = this.requireExecution(executionId);
    const snapshot = this.requireSnapshot(execution.snapshotId);

    if (execution.status === "completed" || execution.status === "completed-with-warning") {
      return execution;
    }
    if (execution.status === "cancelled") {
      throw new Error("Cancelled executions cannot run.");
    }

    const running: EngineeringExecution = {
      ...execution,
      status: "running",
      startedAt: execution.startedAt ?? nowIso(),
      pausedAt: null,
      updatedAt: nowIso(),
    };

    this.repository.update(running);
    this.persist();

    const result =
      execution.status === "running" && execution.currentStageIndex > 0
        ? runPipelineFromPause(running, snapshot)
        : runPipelineOrchestrator(running, { snapshot });

    this.repository.update(result.execution);
    this.persist();
    notifyMissionControlRefresh(result.missionControlRefreshToken, result.execution);
    return result.execution;
  }

  executeStage(executionId: string, stageId: PipelineStageId): EngineeringExecution {
    const execution = this.requireExecution(executionId);
    const snapshot = this.requireSnapshot(execution.snapshotId);

    const running: EngineeringExecution = {
      ...execution,
      status: "running",
      startedAt: execution.startedAt ?? nowIso(),
      updatedAt: nowIso(),
    };

    this.repository.update(running);
    this.persist();

    const result = runPipelineOrchestrator(running, { snapshot, singleStage: stageId });
    this.repository.update(result.execution);
    this.persist();
    return result.execution;
  }

  retryStage(executionId: string, stageId: PipelineStageId): EngineeringExecution {
    const execution = this.requireExecution(executionId);
    const stageIndex = execution.journal.stageRuns.findIndex((s) => s.stageId === stageId);
    if (stageIndex < 0) throw new Error("Stage not found in execution.");

    const resetRuns = execution.journal.stageRuns.map((run, index) =>
      index >= stageIndex
        ? {
            ...run,
            status: "pending" as const,
            startedAt: null,
            completedAt: null,
            durationMs: 0,
            message: null,
            confidence: null,
            warnings: [],
            errors: [],
          }
        : run
    );

    const retried: EngineeringExecution = {
      ...execution,
      status: "pending",
      currentStageIndex: stageIndex,
      pausedAt: null,
      completedAt: null,
      updatedAt: nowIso(),
      journal: {
        ...execution.journal,
        executionEnd: null,
        immutable: false,
        stageRuns: resetRuns,
      },
    };

    this.repository.update(retried);
    this.persist();
    return this.executeStage(executionId, stageId);
  }

  pauseExecution(executionId: string): EngineeringExecution {
    const execution = this.requireExecution(executionId);
    if (execution.status !== "running") {
      throw new Error("Only running executions can be paused.");
    }

    const paused: EngineeringExecution = {
      ...execution,
      status: "pending",
      pausedAt: nowIso(),
      updatedAt: nowIso(),
    };

    this.repository.update(paused);
    this.persist();
    return paused;
  }

  resumeExecution(executionId: string): EngineeringExecution {
    const execution = this.requireExecution(executionId);
    if (execution.status !== "pending" || !execution.pausedAt) {
      throw new Error("Only paused executions can be resumed.");
    }

    const resumed: EngineeringExecution = {
      ...execution,
      status: "running",
      pausedAt: null,
      updatedAt: nowIso(),
    };

    this.repository.update(resumed);
    this.persist();
    return this.executePipeline(executionId);
  }

  cancelExecution(executionId: string): EngineeringExecution {
    const execution = this.requireExecution(executionId);
    if (execution.journal.immutable) {
      throw new Error("Completed executions cannot be cancelled.");
    }

    const cancelled: EngineeringExecution = {
      ...execution,
      status: "cancelled",
      completedAt: nowIso(),
      updatedAt: nowIso(),
      journal: {
        ...execution.journal,
        executionEnd: nowIso(),
        success: false,
        errors: [...execution.journal.errors, "Execution cancelled."],
        immutable: true,
      },
    };

    this.repository.update(cancelled);
    this.persist();
    return cancelled;
  }

  retryExecution(executionId: string): EngineeringExecution {
    const execution = this.requireExecution(executionId);
    if (execution.status !== "failed" && execution.status !== "cancelled") {
      throw new Error("Only failed or cancelled executions can be retried.");
    }

    const retried: EngineeringExecution = {
      ...execution,
      status: "pending",
      currentStageIndex: 0,
      pausedAt: null,
      completedAt: null,
      updatedAt: nowIso(),
      result: createEmptyExecutionResult(execution.id, execution.snapshotId),
      journal: {
        ...execution.journal,
        executionEnd: null,
        durationMs: 0,
        executedStages: [],
        skippedStages: [],
        success: false,
        warnings: [],
        errors: [],
        immutable: false,
        stageRuns: buildInitialStageRuns(),
      },
    };

    this.repository.update(retried);
    this.persist();
    return this.executePipeline(executionId);
  }

  findExecution(id: string): EngineeringExecution | null {
    return this.repository.findById(id);
  }

  findExecutionBySnapshot(snapshotId: string): EngineeringExecution | null {
    return (
      this.listExecutions({ snapshotId }).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )[0] ?? null
    );
  }

  listExecutions(query: ExecutionQuery = {}): EngineeringExecution[] {
    let items = this.repository.findAll();

    if (query.snapshotId) items = items.filter((e) => e.snapshotId === query.snapshotId);
    if (query.equipmentId) items = items.filter((e) => e.context.equipmentId === query.equipmentId);
    if (query.missionId) items = items.filter((e) => e.context.missionId === query.missionId);
    if (query.operatorId) items = items.filter((e) => e.context.operatorId === query.operatorId);
    if (query.status && query.status !== "all") {
      items = items.filter((e) => e.status === query.status);
    }

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getExecutionJournal(executionId: string): ExecutionJournal {
    return this.requireExecution(executionId).journal;
  }

  getExecutionTimeline(executionId: string): PipelineStageRun[] {
    return this.requireExecution(executionId).journal.stageRuns;
  }

  getExecutionResult(executionId: string): EngineeringExecutionResult {
    const execution = this.requireExecution(executionId);
    return execution.result ?? createEmptyExecutionResult(execution.id, execution.snapshotId);
  }

  private requireExecution(id: string): EngineeringExecution {
    const execution = this.findExecution(id);
    if (!execution) throw new Error("Execution not found.");
    if (!execution.result) {
      return {
        ...execution,
        result: createEmptyExecutionResult(execution.id, execution.snapshotId),
      };
    }
    return execution;
  }

  private requireSnapshot(snapshotId: string): EngineeringSnapshot {
    const snapshot = engineeringSnapshotService.findSnapshot(snapshotId);
    if (!snapshot || !isPipelineEligibleSnapshot(snapshot)) {
      throw new Error("Committed snapshot required for pipeline execution.");
    }
    return snapshot;
  }
}

export const engineeringExecutionService = new EngineeringExecutionService();
