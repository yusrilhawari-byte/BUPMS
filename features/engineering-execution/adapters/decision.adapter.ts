import { decisionService } from "@/features/engineering-decision/services/decision.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const decisionAdapter: StageAdapter = {
  stageId: "decision",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.recommendationReport, "Decision");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("decision", false);
      return {
        stageId: "decision",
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

    const serviceResult = decisionService.buildDecisionReport(upstream.report);
    const normalized = normalizeServiceResult("decision", serviceResult, (data) => ({
      decisionReport: data,
    }));

    const policy = resolveFailurePolicy("decision", normalized.success);
    return {
      stageId: "decision",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
