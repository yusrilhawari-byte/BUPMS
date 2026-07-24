import { workOrderService } from "@/features/engineering-work-order/services/work-order.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const workorderAdapter: StageAdapter = {
  stageId: "work-order",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.decisionReport, "Work Order");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("work-order", false);
      return {
        stageId: "work-order",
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

    const serviceResult = workOrderService.buildWorkOrderReport(upstream.report);
    const normalized = normalizeServiceResult("work-order", serviceResult, (data) => ({
      workOrderReport: data,
    }));

    const policy = resolveFailurePolicy("work-order", normalized.success);
    return {
      stageId: "work-order",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
