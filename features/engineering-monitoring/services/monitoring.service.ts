import { fail, ok, type Result } from "@/lib/core/application/result";
import { validationToDomainError } from "@/lib/core/domain/validator";
import type { ExecutionRuntimeReport } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import { buildMonitoringSnapshot } from "@/features/engineering-monitoring/builders/monitoring.builder";
import { buildMonitoringReport } from "@/features/engineering-monitoring/builders/monitoring-report.builder";
import { validateExecutionRuntimeReportInput } from "@/features/engineering-monitoring/shared/validation.helper";

/**
 * Stateless monitoring service — consumes ExecutionRuntimeReport only.
 */
export class MonitoringService {
  analyze(report: ExecutionRuntimeReport): Result<MonitoringReport> {
    const validation = validateExecutionRuntimeReportInput(report);
    if (!validation.valid) {
      return fail(validationToDomainError(validation), "Invalid execution runtime report.");
    }

    if (report.runtimeInstances.length === 0) {
      const emptyReport = buildMonitoringReport(report);
      return ok(emptyReport, "No runtime instances — empty monitoring report.");
    }

    const monitoringReport = buildMonitoringReport(report);
    return ok(monitoringReport, "Monitoring report built.");
  }

  buildSnapshot(report: ExecutionRuntimeReport) {
    return buildMonitoringSnapshot(report);
  }

  summarize(report: ExecutionRuntimeReport): string[] {
    const monitoringReport = buildMonitoringReport(report);
    return monitoringReport.summary;
  }
}

export const monitoringService = new MonitoringService();

/** Convenience: build MonitoringReport directly from ExecutionRuntimeReport. */
export function buildMonitoringReportFromRuntime(
  report: ExecutionRuntimeReport
): Result<MonitoringReport> {
  return monitoringService.analyze(report);
}
