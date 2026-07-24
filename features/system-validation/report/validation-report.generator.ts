import {
  buildSystemValidationReport,
  buildValidationSummary,
} from "@/features/system-validation/builders/report.builder";
import { collectSystemData } from "@/features/system-validation/collectors/system-data.collector";
import {
  runAllModuleValidations,
  validatePipelineStages,
} from "@/features/system-validation/validators";
import type { SystemValidationReport } from "@/features/system-validation/types";

export function generateValidationReport(): SystemValidationReport {
  const start = Date.now();
  const data = collectSystemData();
  const moduleResults = runAllModuleValidations(data);
  const { results: pipelineResults, moduleResult } = validatePipelineStages(data);
  const allModules = [...moduleResults, moduleResult];

  return buildSystemValidationReport({
    moduleResults: allModules,
    pipelineResults,
    executionTime: Date.now() - start,
  });
}

export { buildValidationSummary };
