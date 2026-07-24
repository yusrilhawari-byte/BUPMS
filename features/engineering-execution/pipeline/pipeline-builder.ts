import { PIPELINE_STAGES, PIPELINE_VERSION } from "@/features/engineering-execution/constants";
import type { PipelineDefinition, PipelineStageRun } from "@/features/engineering-execution/types";

export function buildPipelineDefinition(): PipelineDefinition {
  return {
    version: PIPELINE_VERSION,
    stages: PIPELINE_STAGES.map((stage) => ({
      id: stage.id,
      label: stage.label,
      enabled: true,
    })),
  };
}

export function buildInitialStageRuns(): PipelineStageRun[] {
  return PIPELINE_STAGES.map((stage) => ({
    stageId: stage.id,
    label: stage.label,
    status: "pending",
    startedAt: null,
    completedAt: null,
    durationMs: 0,
    message: null,
    confidence: null,
    warnings: [],
    errors: [],
  }));
}
