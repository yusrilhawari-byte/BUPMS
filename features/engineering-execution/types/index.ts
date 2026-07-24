import type { ShiftType } from "@/features/engineering-variable-registry/types";
import type { EngineeringExecutionResult } from "./execution-result";

export type { CalculationReport, ExecutionSummary, EngineeringExecutionResult } from "./execution-result";

export type ExecutionStatus =
  | "pending"
  | "running"
  | "completed"
  | "completed-with-warning"
  | "failed"
  | "cancelled";

export type PipelineStageId =
  | "calculation"
  | "performance"
  | "rule"
  | "finding"
  | "recommendation"
  | "knowledge"
  | "prediction"
  | "decision"
  | "work-order"
  | "automation"
  | "execution-runtime"
  | "monitoring"
  | "verification"
  | "feedback"
  | "knowledge-reinjection"
  | "adaptive-intelligence"
  | "ai-optimization"
  | "engineering-plant-state"
  | "digital-twin"
  | "fleet-intelligence"
  | "enterprise-intelligence";

export type StageRunStatus = "pending" | "running" | "completed" | "skipped" | "failed";

export type PipelineStageRun = {
  stageId: PipelineStageId;
  label: string;
  status: StageRunStatus;
  startedAt: string | null;
  completedAt: string | null;
  durationMs: number;
  message: string | null;
  confidence: number | null;
  warnings: string[];
  errors: string[];
};

export type EngineeringContext = {
  plantId: string;
  plantName: string;
  areaId: string;
  areaName: string;
  equipmentId: string;
  equipmentName: string;
  equipmentType: string;
  missionId: string;
  routeId: string | null;
  checkpointId: string | null;
  shift: ShiftType;
  shiftLabel: string;
  operatorId: string;
  operatorName: string;
  timestamp: string;
  operationalMode: string;
  productionState: string;
  maintenanceState: string;
  snapshotId: string;
  snapshotMetadata: Record<string, string>;
};

export type ExecutionJournal = {
  executionId: string;
  snapshotId: string;
  pipelineVersion: string;
  executionStart: string;
  executionEnd: string | null;
  durationMs: number;
  executedStages: PipelineStageId[];
  skippedStages: PipelineStageId[];
  success: boolean;
  warnings: string[];
  errors: string[];
  stageRuns: PipelineStageRun[];
  immutable: boolean;
};

export type EngineeringExecution = {
  id: string;
  snapshotId: string;
  status: ExecutionStatus;
  pipelineVersion: string;
  context: EngineeringContext;
  journal: ExecutionJournal;
  result: EngineeringExecutionResult;
  currentStageIndex: number;
  pausedAt: string | null;
  createdAt: string;
  updatedAt: string;
  startedAt: string | null;
  completedAt: string | null;
};

export type CreateExecutionInput = {
  snapshotId: string;
  autoExecute?: boolean;
};

export type ExecutionQuery = {
  snapshotId?: string;
  equipmentId?: string;
  missionId?: string;
  status?: ExecutionStatus | "all";
  operatorId?: string;
};

export type ExecutionStoreSnapshot = {
  executions: EngineeringExecution[];
};

export type PipelineDefinition = {
  version: string;
  stages: Array<{ id: PipelineStageId; label: string; enabled: boolean }>;
};
