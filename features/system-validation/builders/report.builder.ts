import { PRODUCT_READY_LABEL } from "@/features/system-validation/constants";
import { calculateScore } from "@/features/system-validation/score/readiness-score.calculator";
import type {
  ModuleValidation,
  PipelineStageValidation,
  SystemValidationReport,
} from "@/features/system-validation/types";
import { nowIso } from "@/features/system-validation/utils";
import { generateId } from "@/lib/core/utils/id";

export function buildValidationSummary(
  overallStatus: SystemValidationReport["overallStatus"],
  overallScore: number,
  validatedModules: string[],
  failedModules: string[]
): string {
  if (overallStatus === "PRODUCTION READY") {
    return `${PRODUCT_READY_LABEL} — all ${validatedModules.length} modules validated at ${overallScore}% readiness.`;
  }
  if (failedModules.length > 0) {
    return `System validation complete at ${overallScore}%. Failed modules: ${failedModules.join(", ")}.`;
  }
  return `System validation complete at ${overallScore}% readiness. ${validatedModules.length} modules validated.`;
}

export function buildSystemValidationReport(input: {
  moduleResults: ModuleValidation[];
  pipelineResults: PipelineStageValidation[];
  executionTime: number;
}): SystemValidationReport {
  const { moduleResults, pipelineResults, executionTime } = input;
  const allModules = moduleResults;
  const { overallScore, overallStatus, failedModules } = calculateScore(allModules);

  const warnings = allModules.flatMap((m) => m.warnings);
  const errors = allModules.flatMap((m) => m.errors);
  const recommendations = allModules
    .map((m) => m.recommendation)
    .filter((r): r is string => r != null);

  const validatedModules = allModules.map((m) => m.moduleName);
  const validationId = generateId("validation");
  const timestamp = nowIso();

  return {
    id: validationId,
    validationId,
    timestamp,
    overallScore,
    overallStatus,
    moduleResults: allModules,
    pipelineResults,
    warnings,
    errors,
    recommendations,
    executionTime,
    validatedModules,
    failedModules,
    summary: buildValidationSummary(overallStatus, overallScore, validatedModules, failedModules),
  };
}
