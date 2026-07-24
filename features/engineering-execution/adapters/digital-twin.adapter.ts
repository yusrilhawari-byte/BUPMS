import { digitalTwinService } from "@/features/digital-twin/services/digital-twin.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const digitalTwinAdapter: StageAdapter = {
  stageId: "digital-twin",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.plantStateReport, "Digital Twin");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("digital-twin", false);
      return {
        stageId: "digital-twin",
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

    const serviceResult = digitalTwinService.buildTwinReport(upstream.report);
    const normalized = normalizeServiceResult("digital-twin", serviceResult, (data) => ({
      digitalTwinReport: data,
    }));

    const policy = resolveFailurePolicy("digital-twin", normalized.success);
    return {
      stageId: "digital-twin",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
