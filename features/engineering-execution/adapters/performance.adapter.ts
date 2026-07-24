import { performanceService } from "@/features/engineering-performance/services/performance.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const performanceAdapter: StageAdapter = {
  stageId: "performance",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.calculationReport, "Performance");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("performance", false);
      return {
        stageId: "performance",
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

    const serviceResult = performanceService.buildSnapshot({
      results: upstream.report.results,
    });
    const normalized = normalizeServiceResult("performance", serviceResult, (data) => ({
      performanceReport: data,
    }));

    const policy = resolveFailurePolicy("performance", normalized.success);
    return {
      stageId: "performance",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
