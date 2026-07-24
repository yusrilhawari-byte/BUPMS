import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { AutomationReport } from "@/features/engineering-automation/types/automation.types";
import type {
  ExecutionRuntimeInstance,
  ExecutionRuntimeReport,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import { buildRuntimeInstances } from "@/features/engineering-execution-runtime/builders/runtime.builder";
import { buildExecutionRuntimeReport } from "@/features/engineering-execution-runtime/builders/runtime-report.builder";
import { buildLifecycles } from "@/features/engineering-execution-runtime/state-machine/state-machine.engine";
import { validateAutomationReportInput } from "@/features/engineering-execution-runtime/shared/validation.helper";

/**
 * Stateless execution runtime service — consumes AutomationReport only.
 */
export class ExecutionRuntimeService {
  buildRuntimeInstances(report: AutomationReport): Result<ExecutionRuntimeInstance[]> {
    const validation = validateAutomationReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid automation report.");
    }

    if (report.automations.length === 0) {
      return ok([], "No automations — no runtime instances created.");
    }

    const instances = buildRuntimeInstances(report);
    return ok(instances, `${instances.length} runtime instance(s) built.`);
  }

  buildExecutionRuntimeReport(report: AutomationReport): Result<ExecutionRuntimeReport> {
    const instancesResult = this.buildRuntimeInstances(report);
    if (!instancesResult.success) {
      return fail(instancesResult.error, instancesResult.message);
    }

    const runtimeReport = buildExecutionRuntimeReport(instancesResult.data, report);
    return ok(runtimeReport, "Execution runtime report built.");
  }

  getLifecycles(instances: ExecutionRuntimeInstance[]) {
    return buildLifecycles(
      instances.map((i) => ({
        id: i.id,
        automationCode: i.automationCode,
        state: i.state,
      }))
    );
  }

  summarize(instances: ExecutionRuntimeInstance[]): string[] {
    const report = buildExecutionRuntimeReport(instances, {
      automations: [],
      executionQueue: [],
      dependencyGraph: { nodes: [], edges: [] },
      assignments: [],
      checklists: [],
      escalations: [],
      verificationPlan: [],
      summary: [],
      timestamp: new Date().toISOString(),
    });
    return report.summary;
  }
}

export const executionRuntimeService = new ExecutionRuntimeService();

/** Convenience: build ExecutionRuntimeReport directly from AutomationReport. */
export function buildExecutionRuntimeReportFromAutomation(
  report: AutomationReport
): Result<ExecutionRuntimeReport> {
  return executionRuntimeService.buildExecutionRuntimeReport(report);
}
