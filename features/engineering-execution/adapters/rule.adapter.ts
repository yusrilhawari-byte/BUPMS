import { ruleService } from "@/features/engineering-rule/services/rule.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const ruleAdapter: StageAdapter = {
  stageId: "rule",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.performanceReport, "Rule");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("rule", false);
      return {
        stageId: "rule",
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

    const serviceResult = ruleService.buildReport(upstream.report);
    const normalized = normalizeServiceResult("rule", serviceResult, (data) => ({
      ruleReport: data,
    }));

    const policy = resolveFailurePolicy("rule", normalized.success);
    return {
      stageId: "rule",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
