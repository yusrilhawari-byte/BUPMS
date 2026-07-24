import { knowledgeReinjectionService } from "@/features/engineering-knowledge-reinjection/services/knowledge-reinjection.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const reinjectionAdapter: StageAdapter = {
  stageId: "knowledge-reinjection",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.feedbackReport, "Knowledge Reinjection");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("knowledge-reinjection", false);
      return {
        stageId: "knowledge-reinjection",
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

    const serviceResult = knowledgeReinjectionService.buildKnowledgeReinjectionReport(upstream.report);
    const normalized = normalizeServiceResult("knowledge-reinjection", serviceResult, (data) => ({
      knowledgeReinjectionReport: data,
    }));

    const policy = resolveFailurePolicy("knowledge-reinjection", normalized.success);
    return {
      stageId: "knowledge-reinjection",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
