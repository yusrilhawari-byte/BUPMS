import { executionRuntimeService } from "@/features/engineering-execution-runtime/services/execution-runtime.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const runtimeAdapter: StageAdapter = {
  stageId: "execution-runtime",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.automationReport, "Execution Runtime");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("execution-runtime", false);
      return {
        stageId: "execution-runtime",
        success: false,
        skipped: false,
        ...policy,
        confidence: 0,
        warnings: [],
        errors: [upstream.error],
        durationMs: Date.now() - start,
        message: upstream.error,
        updatedResults: {},
      };
    }

    const serviceResult = executionRuntimeService.buildExecutionRuntimeReport(upstream.report);
    const normalized = normalizeServiceResult("execution-runtime", serviceResult, (data) => ({
      executionRuntimeReport: data,
    }));

    const policy = resolveFailurePolicy("execution-runtime", normalized.success);
    return {
      stageId: "execution-runtime",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
