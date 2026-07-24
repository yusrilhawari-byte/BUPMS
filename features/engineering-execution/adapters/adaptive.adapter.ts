import { adaptiveIntelligenceService } from "@/features/engineering-adaptive-intelligence/services/adaptive-intelligence.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const adaptiveAdapter: StageAdapter = {
  stageId: "adaptive-intelligence",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(
      ctx.priorResults.knowledgeReinjectionReport,
      "Adaptive Intelligence"
    );
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("adaptive-intelligence", false);
      return {
        stageId: "adaptive-intelligence",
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

    const serviceResult = adaptiveIntelligenceService.buildAdaptiveIntelligenceReport(upstream.report);
    const normalized = normalizeServiceResult("adaptive-intelligence", serviceResult, (data) => ({
      adaptiveIntelligenceReport: data,
    }));

    const policy = resolveFailurePolicy("adaptive-intelligence", normalized.success);
    return {
      stageId: "adaptive-intelligence",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
