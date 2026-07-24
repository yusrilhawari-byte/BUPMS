import { plantStateService } from "@/features/engineering-plant-state/services/plant-state.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const plantStateAdapter: StageAdapter = {
  stageId: "engineering-plant-state",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.optimizationReport, "Plant State");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("engineering-plant-state", false);
      return {
        stageId: "engineering-plant-state",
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

    const serviceResult = plantStateService.buildPlantStateReport(upstream.report);
    const normalized = normalizeServiceResult("engineering-plant-state", serviceResult, (data) => ({
      plantStateReport: data,
    }));

    const policy = resolveFailurePolicy("engineering-plant-state", normalized.success);
    return {
      stageId: "engineering-plant-state",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
