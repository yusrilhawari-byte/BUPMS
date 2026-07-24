import { monitoringService } from "@/features/engineering-monitoring/services/monitoring.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const monitoringAdapter: StageAdapter = {
  stageId: "monitoring",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.executionRuntimeReport, "Monitoring");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("monitoring", false);
      return {
        stageId: "monitoring",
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

    const serviceResult = monitoringService.analyze(upstream.report);
    const normalized = normalizeServiceResult("monitoring", serviceResult, (data) => ({
      monitoringReport: data,
    }));

    const policy = resolveFailurePolicy("monitoring", normalized.success);
    const warnings = normalized.success ? [] : normalized.errors;
    return {
      stageId: "monitoring",
      ...normalized,
      ...policy,
      success: policy.continueWithWarning ? true : normalized.success,
      skipped: false,
      warnings: policy.continueWithWarning ? [...warnings, ...normalized.errors] : normalized.warnings,
      errors: policy.continueWithWarning ? [] : normalized.errors,
      durationMs: Date.now() - start,
    };
  },
};
