import { enterpriseIntelligenceService } from "@/features/enterprise-intelligence/services/enterprise-intelligence.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const enterpriseAdapter: StageAdapter = {
  stageId: "enterprise-intelligence",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(
      ctx.priorResults.fleetIntelligenceReport,
      "Enterprise Intelligence"
    );
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("enterprise-intelligence", false);
      return {
        stageId: "enterprise-intelligence",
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

    const serviceResult = enterpriseIntelligenceService.buildEnterpriseReport(upstream.report);
    const normalized = normalizeServiceResult("enterprise-intelligence", serviceResult, (data) => ({
      enterpriseIntelligenceReport: data,
    }));

    const policy = resolveFailurePolicy("enterprise-intelligence", normalized.success);
    const warnings = normalized.success ? [] : normalized.errors;
    return {
      stageId: "enterprise-intelligence",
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
