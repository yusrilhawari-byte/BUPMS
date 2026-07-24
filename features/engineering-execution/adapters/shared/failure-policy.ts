import type { Result } from "@/lib/core/application/result";
import type { EngineeringExecutionResult, PipelineStageId } from "@/features/engineering-execution/types";
import type { AdapterResult } from "./adapter-types";

/** Stages that halt the pipeline on failure. */
export const STOP_ON_FAILURE_STAGES = new Set<PipelineStageId>(["calculation", "rule"]);

/** Stages that continue with warning on failure. */
export const CONTINUE_WITH_WARNING_STAGES = new Set<PipelineStageId>([
  "monitoring",
  "enterprise-intelligence",
]);

export function resolveFailurePolicy(
  stageId: PipelineStageId,
  success: boolean
): Pick<AdapterResult, "stopPipeline" | "continueWithWarning"> {
  if (success) {
    return { stopPipeline: false, continueWithWarning: false };
  }
  if (STOP_ON_FAILURE_STAGES.has(stageId)) {
    return { stopPipeline: true, continueWithWarning: false };
  }
  if (CONTINUE_WITH_WARNING_STAGES.has(stageId)) {
    return { stopPipeline: false, continueWithWarning: true };
  }
  return { stopPipeline: true, continueWithWarning: false };
}

export function normalizeServiceResult<T>(
  stageId: PipelineStageId,
  result: Result<T>,
  mapData: (data: T) => Partial<EngineeringExecutionResult>,
  confidence = 0.85
): Pick<
  AdapterResult,
  "success" | "skipped" | "confidence" | "warnings" | "errors" | "message" | "updatedResults"
> {
  if (!result.success || !result.data) {
    return {
      success: false,
      skipped: false,
      confidence: 0,
      warnings: [],
      errors: [result.message],
      message: result.message,
      updatedResults: {},
    };
  }

  return {
    success: true,
    skipped: false,
    confidence,
    warnings: [],
    errors: [],
    message: result.message,
    updatedResults: mapData(result.data),
  };
}

export function requireUpstreamReport<T>(
  report: T | null | undefined,
  stageLabel: string
): { ok: true; report: T } | { ok: false; error: string } {
  if (!report) {
    return { ok: false, error: `${stageLabel} requires upstream report.` };
  }
  return { ok: true, report };
}
