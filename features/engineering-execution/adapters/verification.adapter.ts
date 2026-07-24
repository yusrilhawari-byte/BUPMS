import { verificationService } from "@/features/engineering-verification/services/verification.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const verificationAdapter: StageAdapter = {
  stageId: "verification",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.monitoringReport, "Verification");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("verification", false);
      return {
        stageId: "verification",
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

    const serviceResult = verificationService.buildVerificationReport(upstream.report);
    const normalized = normalizeServiceResult("verification", serviceResult, (data) => ({
      verificationReport: data,
    }));

    const policy = resolveFailurePolicy("verification", normalized.success);
    return {
      stageId: "verification",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
