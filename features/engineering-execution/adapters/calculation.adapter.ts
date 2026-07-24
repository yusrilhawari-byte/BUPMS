import type { AdapterContext, AdapterResult, StageAdapter } from "./shared/adapter-types";
import { resolveFailurePolicy, normalizeServiceResult } from "./shared/failure-policy";
import { buildCalculationReportFromSnapshot } from "./shared/snapshot-transform";

export const calculationAdapter: StageAdapter = {
  stageId: "calculation",
  execute(ctx: AdapterContext): AdapterResult {
    const start = Date.now();
    const report = buildCalculationReportFromSnapshot(ctx.snapshot);

    if (report.results.length === 0) {
      const policy = resolveFailurePolicy("calculation", false);
      return {
        stageId: "calculation",
        success: false,
        skipped: false,
        ...policy,
        confidence: 0,
        warnings: [],
        errors: ["No calculation results produced from snapshot."],
        durationMs: Date.now() - start,
        message: "Calculation failed — no results.",
        updatedResults: {},
      };
    }

    const policy = resolveFailurePolicy("calculation", true);
    return {
      stageId: "calculation",
      success: true,
      skipped: false,
      ...policy,
      confidence: 0.9,
      warnings: [],
      errors: [],
      durationMs: Date.now() - start,
      message: `${report.results.length} calculation results produced.`,
      updatedResults: { calculationReport: report },
    };
  },
};
