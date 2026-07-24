import { findingService } from "@/features/engineering-finding/services/finding.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const findingAdapter: StageAdapter = {
  stageId: "finding",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.ruleReport, "Finding");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("finding", false);
      return {
        stageId: "finding",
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

    const serviceResult = findingService.buildReport(upstream.report);
    const normalized = normalizeServiceResult("finding", serviceResult, (data) => ({
      findingReport: data,
    }));

    const policy = resolveFailurePolicy("finding", normalized.success);
    return {
      stageId: "finding",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
