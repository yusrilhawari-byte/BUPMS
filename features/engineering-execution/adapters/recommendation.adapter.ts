import { recommendationService } from "@/features/engineering-recommendation/services/recommendation.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const recommendationAdapter: StageAdapter = {
  stageId: "recommendation",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.findingReport, "Recommendation");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("recommendation", false);
      return {
        stageId: "recommendation",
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

    const serviceResult = recommendationService.buildReport(upstream.report);
    const normalized = normalizeServiceResult("recommendation", serviceResult, (data) => ({
      recommendationReport: data,
    }));

    const policy = resolveFailurePolicy("recommendation", normalized.success);
    return {
      stageId: "recommendation",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
