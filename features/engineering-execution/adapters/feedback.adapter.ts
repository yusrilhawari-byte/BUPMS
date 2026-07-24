import { feedbackService } from "@/features/engineering-feedback/services/feedback.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const feedbackAdapter: StageAdapter = {
  stageId: "feedback",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.verificationReport, "Feedback");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("feedback", false);
      return {
        stageId: "feedback",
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

    const serviceResult = feedbackService.buildFeedbackReport(upstream.report);
    const normalized = normalizeServiceResult("feedback", serviceResult, (data) => ({
      feedbackReport: data,
    }));

    const policy = resolveFailurePolicy("feedback", normalized.success);
    return {
      stageId: "feedback",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
