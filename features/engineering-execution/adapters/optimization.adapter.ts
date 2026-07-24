import { engineeringOptimizationService } from "@/features/engineering-ai-optimization/services/engineering-optimization.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const optimizationAdapter: StageAdapter = {
  stageId: "ai-optimization",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(
      ctx.priorResults.adaptiveIntelligenceReport,
      "AI Optimization"
    );
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("ai-optimization", false);
      return {
        stageId: "ai-optimization",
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

    const serviceResult = engineeringOptimizationService.buildOptimizationReport(upstream.report);
    const normalized = normalizeServiceResult("ai-optimization", serviceResult, (data) => ({
      optimizationReport: data,
    }));

    const policy = resolveFailurePolicy("ai-optimization", normalized.success);
    return {
      stageId: "ai-optimization",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
