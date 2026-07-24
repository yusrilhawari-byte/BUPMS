import { predictionService } from "@/features/engineering-prediction/services/prediction.service";
import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult, requireUpstreamReport } from "./shared/failure-policy";

export const predictionAdapter: StageAdapter = {
  stageId: "prediction",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const upstream = requireUpstreamReport(ctx.priorResults.knowledgeReport, "Prediction");
    if (!upstream.ok) {
      const policy = resolveFailurePolicy("prediction", false);
      return {
        stageId: "prediction",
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

    const serviceResult = predictionService.predict(upstream.report);
    const normalized = normalizeServiceResult("prediction", serviceResult, (data) => ({
      predictionReport: data,
    }));

    const policy = resolveFailurePolicy("prediction", normalized.success);
    return {
      stageId: "prediction",
      ...normalized,
      ...policy,
      durationMs: Date.now() - start,
    };
  },
};
