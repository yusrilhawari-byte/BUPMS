import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { WorkOrderReport } from "@/features/engineering-work-order/types/work-order.types";
import type {
  AutomationReport,
  EngineeringAutomation,
} from "@/features/engineering-automation/types/automation.types";
import { buildAutomationsFromWorkOrders } from "@/features/engineering-automation/builders/automation.builder";
import { buildAutomationReport } from "@/features/engineering-automation/builders/automation-report.builder";
import { buildDependencyGraph } from "@/features/engineering-automation/dependency/dependency.engine";
import { validateWorkOrderReportInput } from "@/features/engineering-automation/shared/validation.helper";

/**
 * Stateless automation service — consumes WorkOrderReport only.
 */
export class AutomationService {
  buildAutomations(report: WorkOrderReport): Result<EngineeringAutomation[]> {
    const validation = validateWorkOrderReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid work order report.");
    }

    if (report.workOrders.length === 0) {
      return ok([], "No work orders — no automations generated.");
    }

    const automations = buildAutomationsFromWorkOrders(report.executionQueue);

    return ok(automations, `${automations.length} automation(s) built.`);
  }

  buildAutomationReport(report: WorkOrderReport): Result<AutomationReport> {
    const automationsResult = this.buildAutomations(report);
    if (!automationsResult.success) {
      return fail(automationsResult.error, automationsResult.message);
    }

    const automationReport = buildAutomationReport(
      automationsResult.data,
      report.workOrders
    );
    return ok(automationReport, "Automation report built.");
  }

  getDependencyGraph(automations: EngineeringAutomation[]) {
    return buildDependencyGraph(automations);
  }

  summarize(automations: EngineeringAutomation[]): string[] {
    const report = buildAutomationReport(automations);
    return report.summary;
  }
}

export const automationService = new AutomationService();

/** Convenience: build AutomationReport directly from WorkOrderReport. */
export function buildAutomationReportFromWorkOrders(
  report: WorkOrderReport
): Result<AutomationReport> {
  return automationService.buildAutomationReport(report);
}
