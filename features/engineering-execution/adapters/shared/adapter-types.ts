import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";
import type {
  EngineeringContext,
  EngineeringExecutionResult,
  PipelineStageId,
} from "@/features/engineering-execution/types";
import type { CalculationReport, ExecutionSummary } from "@/features/engineering-execution/types/execution-result";

/** Context passed to every pipeline adapter. */
export type AdapterContext = {
  executionId: string;
  pipelineVersion: string;
  timestamp: string;
  snapshot: EngineeringSnapshot;
  context: EngineeringContext;
  metadata: Record<string, string>;
  priorResults: EngineeringExecutionResult;
};

/** Normalized adapter output — no engineering logic, only service invocation results. */
export type AdapterResult = {
  stageId: PipelineStageId;
  success: boolean;
  skipped: boolean;
  stopPipeline: boolean;
  continueWithWarning: boolean;
  confidence: number;
  warnings: string[];
  errors: string[];
  durationMs: number;
  message: string | null;
  updatedResults: Partial<EngineeringExecutionResult>;
};

export type StageAdapter = {
  stageId: PipelineStageId;
  execute(ctx: AdapterContext): AdapterResult;
};

export type { CalculationReport, ExecutionSummary };
