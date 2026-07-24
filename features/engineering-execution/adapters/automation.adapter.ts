import { automationService } from "@/features/engineering-automation/services/automation.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const automationAdapter: StageAdapter = {
  stageId: "automation",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.workOrderReport, "Automation");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("automation", false);
      return {
        stageId: "automation",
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

    const serviceResult = automationService.buildAutomationReport(upstream.report);
    const normalized = normalizeServiceResult("automation", serviceResult, (data) => ({
      automationReport: data,
    }));

    const policy = resolveFailurePolicy("automation", normalized.success);
    return {
      stageId: "automation",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
