import { fleetIntelligenceService } from "@/features/fleet-intelligence/services/fleet-intelligence.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const fleetAdapter: StageAdapter = {
  stageId: "fleet-intelligence",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.digitalTwinReport, "Fleet Intelligence");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("fleet-intelligence", false);
      return {
        stageId: "fleet-intelligence",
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

    const serviceResult = fleetIntelligenceService.buildFleetReport([upstream.report]);
    const normalized = normalizeServiceResult("fleet-intelligence", serviceResult, (data) => ({
      fleetIntelligenceReport: data,
    }));

    const policy = resolveFailurePolicy("fleet-intelligence", normalized.success);
    return {
      stageId: "fleet-intelligence",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
