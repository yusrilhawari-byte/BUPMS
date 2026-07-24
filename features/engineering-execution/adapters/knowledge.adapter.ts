import { knowledgeService } from "@/features/engineering-knowledge/services/knowledge.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const knowledgeAdapter: StageAdapter = {
  stageId: "knowledge",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.recommendationReport, "Knowledge");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("knowledge", false);
      return {
        stageId: "knowledge",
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

    const serviceResult = knowledgeService.buildReport(upstream.report);
    const normalized = normalizeServiceResult("knowledge", serviceResult, (data) => ({
      knowledgeReport: data,
    }));

    const policy = resolveFailurePolicy("knowledge", normalized.success);
    return {
      stageId: "knowledge",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
