import { collectSystemData } from "@/features/system-validation/collectors/system-data.collector";
import { generateValidationReport } from "@/features/system-validation/report/validation-report.generator";
import { getValidationStore } from "@/features/system-validation/repositories";
import { calculateScore as computeReadinessScore } from "@/features/system-validation/score/readiness-score.calculator";
import { buildValidationTimeline } from "@/features/system-validation/timeline/validation-timeline.builder";
import type {
  ModuleValidation,
  PipelineStageValidation,
  SystemValidationReport,
  ValidationQuery,
} from "@/features/system-validation/types";
import {
  runAllModuleValidations,
  validatePipelineStages,
} from "@/features/system-validation/validators";

class SystemValidationService {
  private get repository() {
    return getValidationStore().reports;
  }

  private persist() {
    getValidationStore().persist();
  }

  runValidation(): SystemValidationReport {
    const report = generateValidationReport();
    this.repository.create(report);
    this.persist();
    return report;
  }

  runModuleValidation(moduleName: string): ModuleValidation {
    const data = collectSystemData();
    const modules = runAllModuleValidations(data);
    const found = modules.find((m) => m.moduleName === moduleName);
    if (found) return found;

    if (moduleName === "Pipeline") {
      return validatePipelineStages(data).moduleResult;
    }

    throw new Error(`Unknown validation module: ${moduleName}`);
  }

  runPipelineValidation(): PipelineStageValidation[] {
    const data = collectSystemData();
    return validatePipelineStages(data).results;
  }

  calculateScore(modules: ModuleValidation[]) {
    return computeReadinessScore(modules);
  }

  generateReport(): SystemValidationReport {
    return generateValidationReport();
  }

  findReport(validationId: string): SystemValidationReport | null {
    return this.repository.findById(validationId);
  }

  listReports(query: ValidationQuery = {}): SystemValidationReport[] {
    let items = this.repository.findAll();

    if (query.status && query.status !== "all") {
      items = items.filter((r) => r.overallStatus === query.status);
    }

    return items.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  getTimeline(report: SystemValidationReport) {
    return buildValidationTimeline(report.moduleResults);
  }
}

export const systemValidationService = new SystemValidationService();
